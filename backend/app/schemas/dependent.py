from pydantic import BaseModel, ConfigDict
from datetime import date


class DependentCreate(BaseModel):
    taxpayer_id: int
    full_name: str
    date_of_birth: date | None = None
    relationship: str
    identification_number: str | None = None


class DependentUpdate(BaseModel):
    taxpayer_id: int
    full_name: str
    date_of_birth: date | None = None
    relationship: str
    identification_number: str | None = None


class DependentResponse(BaseModel):
    id: int
    taxpayer_id: int
    full_name: str
    date_of_birth: date | None = None
    relationship: str
    identification_number: str | None = None

    model_config = ConfigDict(from_attributes=True)