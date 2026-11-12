from sqlalchemy import Column, Integer, String, Date, Numeric, ForeignKey, Text
from app.database import Base

class Income(Base):
    __tablename__ = "income"

    id = Column(Integer, primary_key=True, index=True)

    taxpayer_id = Column(
        Integer,
        ForeignKey("taxpayer.id"),
        nullable = False
    )

    income_type = Column(
        String(100),
        nullable = False
    )

    amount = Column(
        Numeric(18,2),
        nullable=False
    )

    income_date = Column(
        Date,
        nullable = False
    )

    description = Column(
        Text,
        nullable = True
    )
