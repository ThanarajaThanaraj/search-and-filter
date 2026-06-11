from pydantic import BaseModel


class ProductBase(BaseModel):
    product_name: str
    category: str
    price: float
    stock_status: str
    product_status: str
    supplier_id: int


class ProductCreate(ProductBase):
    pass


class ProductResponse(ProductBase):
    id: int

    class Config:
        from_attributes = True