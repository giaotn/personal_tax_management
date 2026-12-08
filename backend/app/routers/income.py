from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.income import Income
from app.schemas.income import IncomeCreate, IncomeUpdate
from app.models.taxpayer import Taxpayer
router = APIRouter(
    prefix="/income",
    tags=["Income"]
)

@router.post("/")
def create_income(income_data: IncomeCreate, db: Session = Depends(get_db)):
    taxpayer = db.query(Taxpayer).filter(
        Taxpayer.id == income_data.taxpayer_id
    ).first()

    if taxpayer is None:
        raise HTTPException(
            status_code=404,
            detail="Taxpayer not found"
        )

    new_income = Income(**income_data.model_dump())
    db.add(new_income)
    db.commit()
    db.refresh(new_income)

    return new_income

@router.get("/")
def get_incomes(db: Session = Depends(get_db)):
    return db.query(Income).all()

@router.get("/{income_id}")
def get_income(income_id: int, db: Session = Depends(get_db)):
    income = db.query(Income).filter(Income.id == income_id).first()
    if income is None:
        raise HTTPException(
            status_code=404,
            detail="Income not found"
        )
    
    return income

@router.put("/{income_id}")
def update_income(income_id: int, income_data: IncomeUpdate, db: Session = Depends(get_db)):
    income = db.query(Income).filter(Income.id == income_id).first()
    if income is None:
        raise HTTPException(
            status_code=404,
            detail="Income not found"
        )

    income.taxpayer_id = income_data.taxpayer_id
    income.income_type = income_data.income_type
    income.amount = income_data.amount
    income.income_date = income_data.income_date
    income.description = income_data.description

    db.commit()
    db.refresh(income)

    return income

@router.delete("/{income_id}")
def delete_income(income_id: int, db: Session = Depends(get_db)):
    income = db.query(Income).filter(Income.id == income_id).first()
    if income is None:
        raise HTTPException(
            status_code=404,
            detail="Income not found"
        )

    db.delete(income)
    db.refresh()

    return {
        "message": "Income deleted successfully"
    }

