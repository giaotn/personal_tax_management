from pydantic import BaseModel, ConfigDict
from decimal import Decimal
from datetime import date, datetime

class TaxDeclarationCreate(BaseModel):
    taxpayer_id: int
    tax_period: int

class TaxDeclarationUpdate(BaseModel):
    status: str

class TaxDeclarationResponse(BaseModel):
    id: int
    taxpayer_id: int
    tax_period: int
    total_income: Decimal
    total_deduction: Decimal
    taxable_income: Decimal
    tax_amount: Decimal
    status: str
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)