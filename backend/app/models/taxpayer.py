from sqlalchemy import Column, Integer, String, Date
from app.database import Base

class Taxpayer(Base):
    __tablename__ = "taxpayer"
    id = Column(Integer, primary_key=True, index=True)

    tax_code = Column(
        String(20),
        unique=True,
        nullable=False,
        index=True
    )
    full_name = Column(
        String(100),
        nullable=False
    )

    date_of_birth = Column(
        Date,
        nullable=False
    )

    id_number = Column(
        String(12),
        unique=True,
        nullable=False
    )

    address = Column(
        String(100),
        nullable=True
    )

    phone = Column(
        String(20),
        nullable=True
    )

    email = Column(
        String(50),
        nullable = True
    )