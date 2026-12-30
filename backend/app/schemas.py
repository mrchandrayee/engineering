from pydantic import BaseModel, Field

class InterpolationInput(BaseModel):
    x1: float
    y1: float
    x2: float
    y2: float
    x: float

class ConcreteInput(BaseModel):
    shape: str = Field(pattern="^(slab|beam|column)$")
    length_m: float = Field(gt=0)
    width_m: float = Field(gt=0)
    depth_m: float = Field(gt=0)
    waste_percent: float = Field(default=0, ge=0, le=50)

class BeamUDLInput(BaseModel):
    span_m: float = Field(gt=0, le=100)
    load_kn_m: float = Field(gt=0, le=10000)
    elastic_modulus_gpa: float = Field(gt=0, le=1000)
    inertia_cm4: float = Field(gt=0, le=1e12)

class CalculationResponse(BaseModel):
    tool: str
    results: dict
    assumptions: list[str]
