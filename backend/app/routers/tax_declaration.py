from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.tax_declaration import TaxDeclaration
from app.schemas.tax_declaration import TaxDeclarationCreate, TaxDeclarationUpdate
from app.models.taxpayer import Taxpayer


router = APIRouter(
    prefix="/tax-declarations",
    tags=["Tax Declarations"]
)

@router.post("/")
def create_tax_declaration(
    declaration_data: TaxDeclarationCreate,
    db: Session = Depends(get_db)
):
    taxpayer = db.query(Taxpayer).filter(Taxpayer.id==declaration_data.taxpayer_id).first()

    if taxpayer is None:
        raise HTTPException(
            status_code=404,
            detail="Taxpayer not found"
        )

    new_declaration = TaxDeclaration(
        taxpayer_id=declaration_data.taxpayer_id,
        tax_period=declaration_data.tax_period
    )

    db.add(new_declaration)
    db.commit()
    db.refresh(new_declaration)

    return new_declaration

@router.get("/")
def get_tax_declaration(db: Session = Depends(get_db)):
    declaration = db.query(TaxDeclaration).all()
    return declaration

@router.get("/{declaration_id}")
def get_tax_declaration(
    declaration_id: int,
    db: Session = Depends(get_db)
):
    declaration = db.query(TaxDeclaration).filter(
        TaxDeclaration.id == declaration_id
    ).first()

    if declaration is None:
        raise HTTPException(
            status_code=404,
            detail="Tax declaration not found"
        )

    return declaration

@router.get("/taxpayer/{taxpayer_id}")
def get_declarations_by_taxpayer(
    taxpayer_id: int,
    db: Session = Depends(get_db)
):
    taxpayer = db.query(Taxpayer).filter(
        Taxpayer.id == taxpayer_id
    ).first()

    if taxpayer is None:
        raise HTTPException(
            status_code=404,
            detail="Taxpayer not found"
        )

    declarations = db.query(TaxDeclaration).filter(
        TaxDeclaration.taxpayer_id == taxpayer_id
    ).all()

    return declarations

@router.put("/{declaration_id}")
def update_tax_declaration(
    declaration_id: int,
    declaration_data: TaxDeclarationUpdate,
    db: Session = Depends(get_db)
):
    declaration = db.query(TaxDeclaration).filter(
        TaxDeclaration.id == declaration_id
    ).first()

    if declaration is None:
        raise HTTPException(
            status_code=404,
            detail = "Tax declaration not found"
        )

    declaration.status = declaration.status

    db.commit()
    db.refresh(declaration)

    return declaration

@router.delete("/{declaration_id}")
def delete_tax_declaration(
    declaration_id: int,
    db: Session = Depends(get_db)
):
    declaration = db.query(TaxDeclaration).filter(
        TaxDeclaration.id == declaration_id
    ).first()

    if declaration is None:
        raise HTTPException(
            status_code=404,
            detail="Tax declaration not found"
        )

    if declaration.status != "Draft":
        raise HTTPException(
            status_code=400,
            detail="Only draft declarations can be deleted"
        )

    db.delete(declaration)
    db.commit()

    return {"message": "Tax declaration deleted successfully"}

    
