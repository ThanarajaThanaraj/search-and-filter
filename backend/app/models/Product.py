from sqlalchemy import Column, Integer, String, Float, ForeignKey
from app.core.database import Base


class Product(Base):
    __tablename__ = "products"

    id = Column(Integer, primary_key=True, index=True)

    product_name = Column(String(100))
    category = Column(String(100))

    price = Column(Float)

    stock_status = Column(String(50))
    product_status = Column(String(50))

    supplier_id = Column(
        Integer,
        ForeignKey("suppliers.id")
    )