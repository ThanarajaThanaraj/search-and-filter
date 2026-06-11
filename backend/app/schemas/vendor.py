from pydantic import BaseModel


class VendorBase(BaseModel):
    vendor_name: str
    business_name: str
    mobile_number: str
    location: str
    status: str


class VendorCreate(VendorBase):
    pass


class VendorResponse(VendorBase):
    id: int

    class Config:
        from_attributes = True