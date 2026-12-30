from __future__ import annotations

from fastapi import HTTPException
from pydantic import BaseModel, Field

from engineering_service.app import create_service

app = create_service(name="Calculation Execution Service")

class InterpolationInput(BaseModel):
    x1: float
    y1: float
    x2: float
    y2: float
    x: float

class ConcreteInput(BaseModel):
    length_m: float = Field(gt=0)
    width_m: float = Field(gt=0)
    depth_m: float = Field(gt=0)
    waste_percent: float = Field(default=0, ge=0, le=100)

class BeamUDLInput(BaseModel):
    span_m: float = Field(gt=0)
    load_kn_m: float = Field(ge=0)
    elastic_modulus_gpa: float = Field(gt=0)
    inertia_cm4: float = Field(gt=0)

@app.post("/api/v1/calculators/interpolation")
def interpolation(data: InterpolationInput):
    if data.x1 == data.x2:
        raise HTTPException(status_code=422, detail="x1 and x2 must be different.")
    y = data.y1 + (data.x - data.x1) * (data.y2 - data.y1) / (data.x2 - data.x1)
    return {"tool": "interpolation", "results": {"x": data.x, "y": y}, "assumptions": ["Linear interpolation between two known points."]}

@app.post("/api/v1/calculators/concrete")
def concrete(data: ConcreteInput):
    base = data.length_m * data.width_m * data.depth_m
    final = base * (1 + data.waste_percent / 100)
    return {"tool": "concrete", "results": {"net_volume_m3": round(base, 4), "waste_percent": data.waste_percent, "estimated_order_volume_m3": round(final, 4)}, "assumptions": ["Rectangular volume approximation.", "Dimensions are in metres.", "Waste is a material allowance, not a structural design factor."]}

@app.post("/api/v1/calculators/beam-udl")
def beam_udl(data: BeamUDLInput):
    span = data.span_m
    load_n_m = data.load_kn_m * 1000
    modulus_pa = data.elastic_modulus_gpa * 1e9
    inertia_m4 = data.inertia_cm4 * 1e-8
    reaction = data.load_kn_m * span / 2
    moment = data.load_kn_m * span**2 / 8
    deflection_m = 5 * load_n_m * span**4 / (384 * modulus_pa * inertia_m4)
    return {"tool": "beam-udl", "results": {"left_reaction_kn": round(reaction, 4), "right_reaction_kn": round(reaction, 4), "max_shear_kn": round(reaction, 4), "max_bending_moment_kn_m": round(moment, 4), "max_deflection_mm": round(deflection_m * 1000, 4)}, "assumptions": ["Simply supported prismatic beam.", "Uniformly distributed load over the full span.", "Linear elastic Euler-Bernoulli beam theory and small deflection.", "Constant elastic modulus and second moment of area.", "Not a complete code check or professional design certification."]}
