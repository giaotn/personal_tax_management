from pydantic import BaseModel, ConfigDict

from decimal import Decimal
from datetime import datetime

class TaxPaymentCreate(BaseModel):
    tax_declaration_id: int
    amount: Decimal
    payment_method: str
    transaction_code: str | None = None

class TaxPaymentResponse(BaseModel):
    id: int
    tax_declaration_id: int
    amount: Decimal
    payment_date: datetime
    payment_method: str
    transaction_code: str | None = None

    model_config = ConfigDict(from_attributes=True)

class TaxPaymentSummary(BaseModel):
    tax_declaration_id: int
    tax_amount: Decimal
    total_paid: Decimal
    remaining_tax: Decimal