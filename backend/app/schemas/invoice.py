from pydantic import BaseModel


class InvoiceBase(BaseModel):
    invoice_number: str
    invoice_status: str
    order_id: int


class InvoiceCreate(InvoiceBase):
    pass


class InvoiceResponse(InvoiceBase):
    id: int

    class Config:
        from_attributes = True