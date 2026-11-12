from pydantic import BaseModel, ConfigDict
from decimal import Decimal
from datetime import date


class IncomeCreate(BaseModel):
    taxpayer_id: int
    income_type: str
    amount: Decimal
    income_date: date
    description: str

class IncomeUpdate(BaseModel):
    taxpayer_id: int
    income_type: str
    amount: Decimal
    income_date: date
    description: str

class IncomeResponse(BaseModel):
    id: int
    taxpayer_id: int
    income_type: str
    amount: Decimal
    income_date: date
    description: str

model_config = ConfigDict(from_attributes=True)