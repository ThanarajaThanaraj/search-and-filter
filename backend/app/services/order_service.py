from sqlalchemy.orm import Session
from app.models.Order import Order


def get_orders(db: Session,
               keyword: str = "",
               page: int = 1,
               limit: int = 10):

    query = db.query(Order)

    if keyword:
        query = query.filter(
            Order.order_number.ilike(f"%{keyword}%")
        )

    offset = (page - 1) * limit

    return query.offset(offset).limit(limit).all()


def create_order(db: Session, order):

    new_order = Order(**order.dict())

    db.add(new_order)
    db.commit()
    db.refresh(new_order)

    return new_order