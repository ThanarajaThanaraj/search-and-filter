from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.schemas.supplier import SupplierCreate
from app.services.supplier_service import (
    get_suppliers,
    create_supplier
)

router = APIRouter(
    prefix="/suppliers",
    tags=["Suppliers"]
)


@router.get("/search")
def search_suppliers(
    keyword: str = "",
    page: int = 1,
    limit: int = 10,
    db: Session = Depends(get_db)
):
    return get_suppliers(
        db,
        keyword,
        page,
        limit
    )


@router.post("/")
def add_supplier(
    supplier: SupplierCreate,
    db: Session = Depends(get_db)
):
    return create_supplier(
        db,
        supplier
    )