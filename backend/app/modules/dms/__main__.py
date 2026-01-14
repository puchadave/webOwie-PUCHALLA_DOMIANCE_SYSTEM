from fastapi import FastAPI
from .router import router as dms_router

app = FastAPI()
app.include_router(dms_router)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
