from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.schemas.invoice import InvoiceCreate
from app.services.invoice_service import (
    get_invoices,
    create_invoice
)

router = APIRouter(
    prefix="/invoices",
    tags=["Invoices"]
)


@router.get("/search")
def search_invoices(
    keyword: str = "",
    page: int = 1,
    limit: int = 10,
    db: Session = Depends(get_db)
):
    return get_invoices(
        db,
        keyword,
        page,
        limit
    )


@router.post("/")
def add_invoice(
    invoice: InvoiceCreate,
    db: Session = Depends(get_db)
):
    return create_invoice(
        db,
        invoice
    )