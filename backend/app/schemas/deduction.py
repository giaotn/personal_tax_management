from pydantic import BaseModel, ConfigDict
from decimal import Decimal

class DeductionCreate(BaseModel):
    tax_declaration_id: int
    deduction_type: str
    amount: int
    description: int

class DeductionPatch(BaseModel):
    deduction_type: str | None = None
    amount: Decimal | None = None
    description: str | None = None

class DeductionResponse(BaseModel):
    id: int
    tax_declaration_id: int
    deduction_type: str
    amount: Decimal
    description: str | None = None

    model_config = ConfigDict(from_attributes=True)