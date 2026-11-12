from datetime import date
from pydantic import BaseModel, EmailStr, ConfigDict

class TaxpayerCreate(BaseModel):
    tax_code: str
    full_name: str
    date_of_birth: date
    id_number: str
    address: str | None = None
    phone: str | None = None
    email: EmailStr | None = None

class TaxpayerUpdate(BaseModel):
    tax_code: str
    full_name: str
    date_of_birth: date
    id_number: str
    address: str | None = None
    phone: str | None = None
    email: EmailStr | None = None

class TaxpayerResponse(BaseModel):
    id: int
    tax_code: str
    full_name: str
    date_of_birth: date
    id_number: str
    address: str | None = None
    phone: str | None = None
    email: EmailStr | None = None
model_config = ConfigDict(from_attributes=True)