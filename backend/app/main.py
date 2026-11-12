from fastapi import FastAPI

from app.database import engine, Base
from app.models.taxpayer import Taxpayer
from app.models.income import Income
from app.routers import taxpayer, income

Base.metadata.create_all(bind=engine)

app = FastAPI()

app.include_router(taxpayer.router)
app.include_router(income.router)

@app.get("/")
def root():
    return {
        "message": "tax_management_api"
    }