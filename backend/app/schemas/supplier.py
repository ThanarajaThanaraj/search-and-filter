from pydantic import BaseModel


class SupplierBase(BaseModel):
    supplier_name: str
    business_name: str
    mobile_number: str
    location: str
    status: str


class SupplierCreate(SupplierBase):
    pass


class SupplierResponse(SupplierBase):
    id: int

    class Config:
        from_attributes = True