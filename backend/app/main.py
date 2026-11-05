from fastapi import FastAPI

from app.database import engine, Base
from app.models.taxpayer import Taxpayer
from app.routers.taxpayer import router as taxpayer_router

Base.metadata.create_all(bind=engine)

app = FastAPI()

app.include_router(taxpayer_router)
@app.get("/")
def root():
    return {
        "message": "tax_management_api"
    }