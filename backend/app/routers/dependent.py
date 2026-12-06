from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.dependent import Dependent
from app.models.taxpayer import Taxpayer
from app.schemas.dependent import DependentCreate, DependentUpdate

router = APIRouter(
    prefix="/dependent",
    tags=["Dependent"]
)

@router.post("/")
def create_dependent(
    dependent_data: DependentCreate,
    db: Session = Depends(get_db)
):
    taxpayer = db.query(Taxpayer).filter(
        Taxpayer.id == dependent_data.taxpayer_id
    ).first()

    if taxpayer is None:
        raise HTTPException(
            status_code=404,
            detail="Taxpayer not found"
        )

    new_dependent = Dependent(**dependent_data.model_dump())

    db.add(new_dependent)
    db.commit()
    db.refresh(new_dependent)

    return new_dependent

@router.get("/")
def get_dependents(db: Session = Depends(get_db)):
    dependents = db.query(Dependent).all()
    return dependents

@router.put("/{dependent_id}")
def update_dependent(
    dependent_id: int,
    dependent_data: DependentUpdate,
    db: Session = Depends(get_db)
):
    dependent = db.query(Dependent).filter(
        Dependent.id == dependent_id
    ).first()

    if dependent is None:
        raise HTTPException(
            status_code=404,
            detail="Dependent not found"
        )

    taxpayer = db.query(Taxpayer).filter(
        Taxpayer.id == dependent_data.taxpayer_id
    ).first()

    if taxpayer is None:
        raise HTTPException(
            status_code=404,
            detail="Taxpayer not found"
        )

    dependent.taxpayer_id = dependent_data.taxpayer_id
    dependent.full_name = dependent_data.full_name
    dependent.date_of_birth = dependent_data.date_of_birth
    dependent.relationship = dependent_data.relationship
    dependent.identification_number = dependent_data.identification_number

    db.commit()
    db.refresh(dependent)

    return dependent

@router.delete("/{dependent_id}")
def delete_dependent(
    dependent_id: int,
    db: Session = Depends(get_db)
):
    dependent = db.query(Dependent).filter(
        Dependent.id == dependent_id
    ).first()

    if dependent is None:
        raise HTTPException(
            status_code=404,
            detail="Dependent not found"
        )

    db.delete(dependent)
    db.commit()

    return {"message": "Dependent deleted successfully"}