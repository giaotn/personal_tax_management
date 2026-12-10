from fastapi import FastAPI

from app.database import engine, Base
from app.models.taxpayer import Taxpayer
from app.models.income import Income
from app.models.dependent import Dependent
from app.models.deduction import Deduction
from app.models.tax_declaration import TaxDeclaration
from app.models.tax_payment import TaxPayment
from app.routers import taxpayer, income, dependent, tax_declaration, deduction, tax_payment

Base.metadata.create_all(bind=engine)

app = FastAPI()

app.include_router(taxpayer.router)
app.include_router(income.router)
app.include_router(dependent.router)
app.include_router(tax_declaration.router)
app.include_router(deduction.router)
app.include_router(tax_payment.router)

@app.get("/")
def root():
    return {
        "message": "tax_management_api"
    }