from sqlalchemy import Column, Integer, String, Date, ForeignKey, Text, Numeric
from app.database import Base

class Deduction(Base):
    __tablename__ = "deduction"
    
    id = Column(Integer, primary_key=True, index=True)

    tax_declaration_id = Column(
        Integer,
        ForeignKey("tax_declaration.id"),
        nullable=False
    )
    deduction_type = Column(
        String(100), 
        nullable=False
    )
    amount = Column(
        Numeric(18, 2), 
        nullable=False
    )
    description = Column(
        Text, 
        nullable=True
    )
    