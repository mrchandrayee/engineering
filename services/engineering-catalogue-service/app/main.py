from engineering_service.app import create_service

app = create_service(name="Engineering Catalogue Service")

TOOLS = [
    {"slug": "interpolation", "name": "Linear Interpolation", "category": "Mathematics", "description": "Find an intermediate value between two known data points.", "status": "available"},
    {"slug": "concrete", "name": "Concrete Volume Estimator", "category": "Quantity", "description": "Estimate rectangular slab, beam or column concrete volume.", "status": "available"},
    {"slug": "beam-udl", "name": "Simply Supported Beam (UDL)", "category": "Structural Analysis", "description": "Basic elastic response for a simply supported beam with full-span UDL.", "status": "available"},
]

@app.get("/api/v1/tools")
def list_tools():
    return TOOLS

@app.get("/api/v1/tools/{slug}")
def get_tool(slug: str):
    from fastapi import HTTPException
    for tool in TOOLS:
        if tool["slug"] == slug:
            return tool
    raise HTTPException(status_code=404, detail="Tool not found")
