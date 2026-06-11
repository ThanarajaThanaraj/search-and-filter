from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.schemas.order import OrderCreate
from app.services.order_service import (
    get_orders,
    create_order
)

router = APIRouter(
    prefix="/orders",
    tags=["Orders"]
)


@router.get("/search")
def search_orders(
    keyword: str = "",
    page: int = 1,
    limit: int = 10,
    db: Session = Depends(get_db)
):
    return get_orders(
        db,
        keyword,
        page,
        limit
    )


@router.post("/")
def add_order(
    order: OrderCreate,
    db: Session = Depends(get_db)
):
    return create_order(
        db,
        order
    )