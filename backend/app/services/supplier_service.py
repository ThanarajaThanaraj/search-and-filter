from sqlalchemy.orm import Session
from app.models.Supplier import Supplier


def get_suppliers(db: Session,
                  keyword: str = "",
                  page: int = 1,
                  limit: int = 10):

    query = db.query(Supplier)

    if keyword:
        query = query.filter(
            Supplier.supplier_name.ilike(f"%{keyword}%")
        )

    offset = (page - 1) * limit

    return query.offset(offset).limit(limit).all()


def create_supplier(db: Session, supplier):

    new_supplier = Supplier(**supplier.dict())

    db.add(new_supplier)
    db.commit()
    db.refresh(new_supplier)

    return new_supplier