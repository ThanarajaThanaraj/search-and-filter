from sqlalchemy.orm import Session
from app.models.Vendor import Vendor


def get_vendors(db: Session,
                keyword: str = "",
                page: int = 1,
                limit: int = 10):

    query = db.query(Vendor)

    if keyword:
        query = query.filter(
            Vendor.vendor_name.ilike(f"%{keyword}%")
        )

    offset = (page - 1) * limit

    return query.offset(offset).limit(limit).all()


def create_vendor(db: Session, vendor):

    new_vendor = Vendor(**vendor.dict())

    db.add(new_vendor)
    db.commit()
    db.refresh(new_vendor)

    return new_vendor