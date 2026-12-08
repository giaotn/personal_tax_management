from sqlalchemy import Column, Integer, String, Numeric, DateTime, ForeignKey
from sqlalchemy.sql import func

from app.database import Base


class TaxDeclaration(Base):
    __tablename__ = "tax_declaration"

    id = Column(Integer, primary_key=True, index=True)

    taxpayer_id = Column(
        Integer,
        ForeignKey("taxpayer.id"),
        nullable=False
    )

    tax_period = Column(
        Integer,
        nullable=False
    )

    total_income = Column(
        Numeric(18, 2),
        nullable=False,
        default=0
    )

    total_deduction = Column(
        Numeric(18, 2),
        nullable=False,
        default=0
    )

    taxable_income = Column(
        Numeric(18, 2),
        nullable=False,
        default=0
    )

    tax_amount = Column(
        Numeric(18, 2),
        nullable=False,
        default=0
    )

    status = Column(
        String(30),
        nullable=False,
        default="Draft"
    )

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False
    )