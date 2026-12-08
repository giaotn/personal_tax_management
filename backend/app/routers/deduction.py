from fastapi import Depends, APIRouter, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.deduction import Deduction
from app.models.tax_declaration import TaxDeclaration
from app.schemas.deduction import DeductionCreate, DeductionPatch, DeductionResponse

router = APIRouter(
    prefix="/deductions",
    tags=["Deductions"]
)
#8/12/26 them response_model cho cac module khac
@router.post("/", response_model=DeductionResponse) 
def create_deduction(deduction_data: DeductionCreate, db: Session = Depends(get_db)):
    declaration = db.query(TaxDeclaration).filter(
        TaxDeclaration.id == deduction_data.tax_declaration_id
    ).first()

    if declaration is None:
        raise HTTPException(
            status_code=404,
            detail="Tax declaration not found"
        )

    new_deduction = Deduction(**deduction_data.model_dumps())

    db.add(new_deduction)
    db.commit()
    db.refresh(new_deduction)

    return new_deduction

@router.get("/")
def get_deductions(db: Session = Depends(get_db)):
    deductions = db.query(Deduction).all()

    return deductions

@router.get("/{deduction_id}")
def get_deduction(deduction_id: int, db: Session = Depends(get_db)):
    deduction = db.query(Deduction).filter(
        Deduction.id == deduction_id
    ).first()

    if deduction is None:
        raise HTTPException(
            status_code=404,
            detail="Deduction not found"
        )

    return deduction


@router.patch("/{deduction_id}", response_model=DeductionResponse)
def patch_deduction(deduction_id: int, deduction_data: DeductionPatch,db: Session = Depends(get_db)):
    # Tìm Deduction cần cập nhật
    deduction = db.query(Deduction).filter(
        Deduction.id == deduction_id
    ).first()

    # Kiểm tra Deduction có tồn tại không
    if deduction is None:
        raise HTTPException(
            status_code=404,
            detail="Deduction not found"
        )

    # Chuyển Pydantic object thành dictionary
    update_data = deduction_data.model_dump(exclude_unset=True)

    # Cập nhật từng field
    for key, value in update_data.items():
        setattr(deduction, key, value)

    # Lưu thay đổi
    db.commit()
    db.refresh(deduction)

    return deduction

@router.delete("/{deduction_id}")
def delete_deduction(deduction_id: int, db: Session = Depends(get_db)):
    deduction = db.query(Deduction).filter(
        Deduction.id == deduction_id
    ).first()

    if deduction is None:
        raise HTTPException(
            status_code=404,
            detail="Deduction not found"
        )

    declaration = db.query(TaxDeclaration).filter(
        TaxDeclaration.id == deduction.tax_declaration_id
    ).first()

    if declaration.status != "Draft":
        raise HTTPException(
            status_code=400,
            detail="Cannot delete deduction from a non-draft declaration"
        )

    db.delete(deduction)
    db.commit()

    return {
        "message": "Deduction deleted successfully"
    }