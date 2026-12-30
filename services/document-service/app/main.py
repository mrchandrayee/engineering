import os, uuid
from pathlib import Path
from fastapi import File, Form, HTTPException, UploadFile
from fastapi.responses import FileResponse
from engineering_service.app import create_service
app = create_service(name="Engineering Document Service")
UPLOAD_DIR=Path(os.getenv("UPLOAD_DIR","/var/lib/engineering-documents"))
MAX_UPLOAD_MB=int(os.getenv("MAX_UPLOAD_MB","20"))
ALLOWED_TYPES={"application/pdf","image/png","image/jpeg","text/plain"}
UPLOAD_DIR.mkdir(parents=True,exist_ok=True)

@app.post("/api/v1/library")
async def upload_resource(title: str=Form(...), category: str=Form("General"),
                          description: str=Form(""), file: UploadFile=File(...)):
    if file.content_type not in ALLOWED_TYPES:
        raise HTTPException(status_code=415,detail="Unsupported file type.")
    content=await file.read(MAX_UPLOAD_MB*1024*1024+1)
    if len(content)>MAX_UPLOAD_MB*1024*1024:
        raise HTTPException(status_code=413,detail=f"File exceeds {MAX_UPLOAD_MB} MB limit.")
    resource_id=uuid.uuid4().hex
    safe_name=Path(file.filename or "resource").name
    stored_name=f"{resource_id}{Path(safe_name).suffix[:12]}"
    (UPLOAD_DIR/stored_name).write_bytes(content)
    # Local-volume bootstrap only; production requires tenant authorization,
    # durable metadata, malware scanning and private object storage.
    return {"id":resource_id,"title":title.strip()[:200],"category":category.strip()[:100],
            "description":description.strip()[:2000],"filename":safe_name,
            "content_type":file.content_type,"size_bytes":len(content),
            "download_url":f"/api/v1/library/{resource_id}/download"}

@app.get("/api/v1/library/{resource_id}/download")
def download_resource(resource_id: str):
    matches=list(UPLOAD_DIR.glob(f"{resource_id}.*"))
    if not matches:
        raise HTTPException(status_code=404,detail="Resource not found.")
    return FileResponse(matches[0],filename=matches[0].name)
