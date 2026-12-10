from sqlalchemy import Column, Integer, String, Numeric, DateTime, ForeignKey
from sqlalchemy.sql import func

from app.database import Base

class TaxPayment(Base):
    __tablename__ = "tax_payment"

    id = Column(Integer, primary_key=True, index=True)

    tax_declaration_id = Column(
        Integer,
        ForeignKey("tax_declaration.id"),
        nullable=False
    )

    amount = Column(
        Numeric(18, 2), 
        nullable=False
    )

    payment_date = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False
    )

    payment_method = Column(
        String(50), 
        nullable=False
    )

    transaction_code = Column(
        String(100), 
        nullable=True
    )