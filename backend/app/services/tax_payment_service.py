from decimal import Decimal
from sqlalchemy import func
from sqlalchemy.orm import Session

from app.models.tax_payment import TaxPayment
from app.models.tax_declaration import TaxDeclaration
from app.schemas.tax_payment import TaxPaymentCreate


def get_total_paid(declaration_id: int,db: Session) -> Decimal:
    total_paid = db.query(
        func.sum(TaxPayment.amount)
    ).filter(
        TaxPayment.tax_declaration_id == declaration_id
    ).scalar()

    return total_paid or Decimal("0")

def calculate_remaining_tax(declaration: TaxDeclaration,db: Session):
    total_paid = get_total_paid(declaration.id, db)

    remaining_tax = declaration.tax_amount - total_paid

    return {
        "tax_declaration_id": declaration.id,
        "tax_amount": declaration.tax_amount,
        "total_paid": total_paid,
        "remaining_tax": remaining_tax
    }

def create_payment(payment_data: TaxPaymentCreate, db: Session):
    declaration = db.query(TaxDeclaration).filter(
        TaxDeclaration.id == payment_data.tax_declaration_id
    ).first()

    if declaration is None:
        raise ValueError("Tax declaration not found")

    if payment_data.amount <= 0:
        raise ValueError("Payment amount must be greater than 0")

    summary = calculate_remaining_tax(declaration, db)

    if payment_data.amount > summary["remaining_tax"]:
        raise ValueError("Payment exceeds remaining tax")

    new_payment = TaxPayment(
        **payment_data.model_dump()
    )

    db.add(new_payment)
    db.commit()
    db.refresh(new_payment)

    return new_payment

def get_payment_summary(declaration_id: int, db: Session):
    declaration = db.query(TaxDeclaration).filter(
        TaxDeclaration.id == declaration_id
    ).first()

    if declaration is None:
        raise ValueError("Tax declaration not found")

    return calculate_remaining_tax(declaration, db)