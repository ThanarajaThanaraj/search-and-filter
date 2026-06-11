from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.schemas.vendor import VendorCreate
from app.services.vendor_service import (
    get_vendors,
    create_vendor
)

router = APIRouter(
    prefix="/vendors",
    tags=["Vendors"]
)


@router.get("/search")
def search_vendors(
    keyword: str = "",
    page: int = 1,
    limit: int = 10,
    db: Session = Depends(get_db)
):
    return get_vendors(
        db,
        keyword,
        page,
        limit
    )


@router.post("/")
def add_vendor(
    vendor: VendorCreate,
    db: Session = Depends(get_db)
):
    return create_vendor(
        db,
        vendor
    )