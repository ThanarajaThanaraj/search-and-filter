from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.schemas.product import ProductCreate
from app.services.product_service import (
    get_products,
    create_product
)

router = APIRouter(
    prefix="/products",
    tags=["Products"]
)


@router.get("/search")
def search_products(
    keyword: str = "",
    page: int = 1,
    limit: int = 10,
    db: Session = Depends(get_db)
):
    return get_products(
        db,
        keyword,
        page,
        limit
    )


@router.post("/")
def add_product(
    product: ProductCreate,
    db: Session = Depends(get_db)
):
    return create_product(
        db,
        product
    )