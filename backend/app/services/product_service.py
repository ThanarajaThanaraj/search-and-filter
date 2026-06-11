from sqlalchemy.orm import Session
from app.models.Product import Product


def get_products(db: Session,
                 keyword: str = "",
                 page: int = 1,
                 limit: int = 10):

    query = db.query(Product)

    if keyword:
        query = query.filter(
            Product.product_name.ilike(f"%{keyword}%")
        )

    offset = (page - 1) * limit

    return query.offset(offset).limit(limit).all()


def create_product(db: Session, product):

    new_product = Product(**product.dict())

    db.add(new_product)
    db.commit()
    db.refresh(new_product)

    return new_product