from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.tax_payment import TaxPayment
from app.models.tax_declaration import TaxDeclaration
from app.schemas.tax_payment import TaxPaymentCreate, TaxPaymentResponse, TaxPaymentSummary

from app.services.tax_payment_service import create_payment, calculate_remaining_tax

router = APIRouter(
    prefix="/tax-payments",
    tags=["Tax Payments"]
)

@router.post("/", response_model=TaxPaymentResponse)
def create_tax_payment(payment_data: TaxPaymentCreate, db: Session = Depends(get_db)):
    try:
        return create_payment(payment_data, db)

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )

@router.get("/")
def get_tax_payments(db: Session = Depends(get_db)):
    payments = db.query(TaxPayment).all()
    return payments

@router.get("/{payment_id}")
def get_tax_payment(payment_id: int, db: Session = Depends(get_db)):
    payment = db.query(TaxPayment).filter(
        TaxPayment.id == payment_id
    ).first()

    if payment is None:
        raise HTTPException(
            status_code=404,
            detail="Payment not found"
        )

    return payment

@router.get("/declaration/{declaration_id}", response_model=list[TaxPaymentResponse])
def get_payments_by_declaration(declaration_id: int,db: Session = Depends(get_db)):
    declaration = db.query(TaxDeclaration).filter(
        TaxDeclaration.id == declaration_id
    ).first()

    if declaration is None:
        raise HTTPException(
            status_code=404,
            detail="Tax declaration not found"
        )

    payments = db.query(TaxPayment).filter(
        TaxPayment.tax_declaration_id == declaration_id
    ).all()

    return payments

@router.get("/declaration/{declaration_id}/summary", response_model=TaxPaymentSummary)
def get_tax_payment_summary(declaration_id: int, db: Session = Depends(get_db)):
    try:
        return get_payment_summary(declaration_id, db)

    except ValueError as error:
        raise HTTPException(
            status_code=404,
            detail=str(error)
        )