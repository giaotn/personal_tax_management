from sqlalchemy import Column, Integer, String, Date, ForeignKey
from app.database import Base

class Dependent(Base):
    __tablename__ = "dependent"

    id = Column(Integer, primary_key=True, index=True)

    taxpayer_id = Column(
        Integer,
        ForeignKey("taxpayer.id"),
        nullable=False
    )

    full_name = Column(
        String(100),
        nullable=False
    )

    date_of_birth = Column(
        Date,
        nullable=True
    )

    relationship = Column(
        String(50),
        nullable=False
    )

    identification_number = Column(
        String(20),
        nullable=True
    )