from pydantic import BaseModel


class OrderBase(BaseModel):
    order_number: str
    order_status: str
    product_id: int
    supplier_id: int
    vendor_id: int


class OrderCreate(OrderBase):
    pass


class OrderResponse(OrderBase):
    id: int

    class Config:
        from_attributes = True