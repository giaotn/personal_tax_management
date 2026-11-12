from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.taxpayer import Taxpayer
from app.schemas.taxpayer import TaxpayerCreate
from app.schemas.taxpayer import TaxpayerUpdate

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

@router.put("/{taxpayer_id}")
def update_taxpayer(taxpayer_id: int, taxpayer_data: TaxpayerUpdate, db: Session = Depends(get_db)):
    #Find taxpayer by id
    taxpayer = db.query(Taxpayer).filter(Taxpayer.id == taxpayer_id).first()

    #Check whether taxpayer exist
    if taxpayer is None:
        raise HTTPException(
            status_code = 404,
            detail = "Taxpayer not found"
        )

    #Update
    taxpayer.tax_code = taxpayer_data.tax_code,
    taxpayer.full_name = taxpayer_data.full_name,
    taxpayer.date_of_birth = taxpayer_data.date_of_birth,
    taxpayer.id_number = taxpayer_data.id_number,
    taxpayer.address = taxpayer_data.address,
    taxpayer.phone = taxpayer_data.phone,
    taxpayer.email = taxpayer_data.email

    #Save changes to database
    db.commit()

    #Refresh
    db.refresh(taxpayer)

    return taxpayer

@router.delete("/{taxpayer_id}")
def delete_taxpayer(taxpayer_id: int, db: Session = Depends(get_db)):
    taxpayer = db.query(Taxpayer).filter(Taxpayer.id == taxpayer_id).first()
    if taxpayer is None:
        raise HTTPException(
            status_code = 404,
            detail = "Taxpayer not found"
        )
    db.delete(taxpayer)
    db.commit()

    return {
        "message": "Taxpayer deleted successfully"
    }
    