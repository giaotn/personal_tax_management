from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.tax_payment import TaxPayment
from app.models.tax_declaration import TaxDeclaration
from app.schemas.tax_payment import TaxPaymentCreate, TaxPaymentResponse

router = APIRouter(
    prefix="/tax-payments",
    tags=["Tax Payments"]
)

@router.post("/")
def tax_payment_create(payment_data: TaxPaymentCreate, db: Session = Depends(get_db)):
    declaration = db.query(TaxDeclaration).filter(
        TaxDeclaration.id = payment_data.tax_declaration_id
    ).first()

    if declaration is None:
        raise HTTPException(
            status_code=404,
            detail="Tax declaration not found"
        )

    new_payment = TaxPayment(**payment_data.model_dump())

    db.add(new_payment)
    db.commit()
    db.refresh(new_payment)

    return new_payment

@router.get("/")
def get_tax_payments(db: Session = Depends(get_db)):
    payments = db.query(TaxPayment).all()
    return payments

@router.get("/{payment_id}")
def get_tax_payment(payment_id: int, db: Session = Depends(get_db)):
    payment = db.query(TaxPayment).filter(
        TaxPayment.id = payment_id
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


    