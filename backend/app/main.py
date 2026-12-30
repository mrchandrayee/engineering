import json, os, uuid
from pathlib import Path
from fastapi import FastAPI, Depends, HTTPException, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session
from .database import Base, engine, get_db
from .models import Calculation, LibraryResource
from .schemas import InterpolationInput, ConcreteInput, BeamUDLInput
from .calculators import interpolate, concrete_volume, beam_udl

Base.metadata.create_all(bind=engine)
UPLOAD_DIR = Path(os.getenv("UPLOAD_DIR", "./uploads"))
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
MAX_UPLOAD_MB = int(os.getenv("MAX_UPLOAD_MB", "20"))
ALLOWED_TYPES = {"application/pdf", "image/png", "image/jpeg", "text/plain"}

app = FastAPI(
    title="Engineering Cloud API",
    description="Independent Civil & Structural Engineering SaaS MVP API. No SkyCiv API dependency.",
    version="0.1.0",
)

origins = os.getenv("CORS_ORIGINS", "http://localhost:3000").split(",")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[o.strip() for o in origins],
    allow_credentials=True,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
)

def save_calculation(db: Session, tool: str, inputs: dict, results: dict):
    record = Calculation(tool=tool, inputs_json=json.dumps(inputs), results_json=json.dumps(results))
    db.add(record)
    db.commit()
    db.refresh(record)
    return record

@app.get("/")
def root():
    return {"name": "Engineering Cloud API", "docs": "/docs", "status": "running"}

@app.get("/health")
def health():
    return {"status": "ok"}

@app.get("/api/v1/tools")
def tools():
    return [
        {"slug": "interpolation", "name": "Linear Interpolation", "category": "Mathematics", "description": "Find an intermediate value between two known data points.", "status": "available"},
        {"slug": "concrete", "name": "Concrete Volume Estimator", "category": "Quantity", "description": "Estimate rectangular slab, beam or column concrete volume.", "status": "available"},
        {"slug": "beam-udl", "name": "Simply Supported Beam (UDL)", "category": "Structural Analysis", "description": "Basic elastic response for a simply supported beam with full-span UDL.", "status": "available"},
    ]

@app.post("/api/v1/calculators/interpolation")
def run_interpolation(data: InterpolationInput, db: Session = Depends(get_db)):
    try:
        result = interpolate(data)
    except ValueError as exc:
        raise HTTPException(status_code=422, detail=str(exc))
    save_calculation(db, "interpolation", data.model_dump(), result)
    return {"tool": "interpolation", "results": result, "assumptions": ["Linear interpolation between two known points."]}

@app.post("/api/v1/calculators/concrete")
def run_concrete(data: ConcreteInput, db: Session = Depends(get_db)):
    result = concrete_volume(data)
    save_calculation(db, "concrete", data.model_dump(), result)
    return {"tool": "concrete", "results": result, "assumptions": ["Rectangular volume approximation.", "Dimensions are in metres.", "Waste is a material allowance, not a structural design factor."]}

@app.post("/api/v1/calculators/beam-udl")
def run_beam(data: BeamUDLInput, db: Session = Depends(get_db)):
    result = beam_udl(data)
    save_calculation(db, "beam-udl", data.model_dump(), result)
    return {"tool": "beam-udl", "results": result, "assumptions": [
        "Simply supported prismatic beam.",
        "Uniformly distributed load over the full span.",
        "Linear elastic Euler-Bernoulli beam theory and small deflection.",
        "Constant elastic modulus and second moment of area.",
        "Not a complete code check or professional design certification."
    ]}

@app.get("/api/v1/calculations")
def calculation_history(limit: int = 20, db: Session = Depends(get_db)):
    rows = db.query(Calculation).order_by(Calculation.id.desc()).limit(min(max(limit, 1), 100)).all()
    return [{
        "id": r.id, "tool": r.tool,
        "inputs": json.loads(r.inputs_json),
        "results": json.loads(r.results_json),
        "created_at": r.created_at.isoformat()
    } for r in rows]

@app.get("/api/v1/library")
def list_library(db: Session = Depends(get_db)):
    rows = db.query(LibraryResource).order_by(LibraryResource.id.desc()).all()
    return [{
        "id": r.id, "title": r.title, "category": r.category,
        "description": r.description, "filename": r.filename,
        "content_type": r.content_type, "size_bytes": r.size_bytes,
        "created_at": r.created_at.isoformat(),
        "download_url": f"/api/v1/library/{r.id}/download"
    } for r in rows]

@app.post("/api/v1/library")
async def upload_library(
    title: str = Form(...),
    category: str = Form("General"),
    description: str = Form(""),
    file: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    if file.content_type not in ALLOWED_TYPES:
        raise HTTPException(status_code=415, detail="Only PDF, PNG, JPEG and plain text files are allowed in this MVP.")
    content = await file.read()
    if len(content) > MAX_UPLOAD_MB * 1024 * 1024:
        raise HTTPException(status_code=413, detail=f"File exceeds {MAX_UPLOAD_MB} MB limit.")
    suffix = Path(file.filename or "resource").suffix[:12]
    stored = f"{uuid.uuid4().hex}{suffix}"
    (UPLOAD_DIR / stored).write_bytes(content)
    row = LibraryResource(
        title=title.strip()[:200], category=category.strip()[:100],
        description=description.strip()[:2000], filename=Path(file.filename or stored).name,
        stored_name=stored, content_type=file.content_type or "application/octet-stream",
        size_bytes=len(content)
    )
    db.add(row); db.commit(); db.refresh(row)
    return {"id": row.id, "title": row.title, "filename": row.filename}

@app.get("/api/v1/library/{resource_id}/download")
def download_library(resource_id: int, db: Session = Depends(get_db)):
    row = db.get(LibraryResource, resource_id)
    if not row:
        raise HTTPException(status_code=404, detail="Resource not found.")
    path = UPLOAD_DIR / row.stored_name
    if not path.exists():
        raise HTTPException(status_code=404, detail="Stored file is missing.")
    return FileResponse(path, media_type=row.content_type, filename=row.filename)
