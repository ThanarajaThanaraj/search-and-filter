from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.services.search_service import global_search

router = APIRouter(
    prefix="/search",
    tags=["Global Search"]
)


@router.get("/global")
def search_all(
    keyword: str,
    db: Session = Depends(get_db)
):
    return global_search(
        db,
        keyword
    )