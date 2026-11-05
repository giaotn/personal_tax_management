from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.taxpayer import Taxpayer
from app.schemas.taxpayer import TaxpayerCreate

router = APIRouter(
    prefix="/taxpayers",
    tags=["Taxpayers"]
)

@router.post("/")
def create_taxpayer(taxpayer: TaxpayerCreate, db: Session = Depends(get_db)):
    new_taxpayer = Taxpayer(
        tax_code = taxpayer.tax_code,
        full_name = taxpayer.full_name,
        date_of_birth = taxpayer.date_of_birth,
        id_number = taxpayer.id_number,
        address = taxpayer.address,
        phone = taxpayer.phone,
        email = taxpayer.email
    )
    db.add(new_taxpayer)
    db.commit()
    db.refresh(new_taxpayer)
    return new_taxpayer

@router.get("/")
def get_taxpayers(db: Session = Depends(get_db)):
    return db.query(Taxpayer).all()

@router.get("/{taxpayer_id}")
def get_taxpayer(taxpayer_id: int, db: Session = Depends(get_db)):
    taxpayer = db.query(Taxpayer).filter(Taxpayer.id == taxpayer_id).first()
    if(taxpayer is None):
        raise HTTPException(
            status_code = 404,
            detail = "Taxpayer not found"
        )
    return taxpayer