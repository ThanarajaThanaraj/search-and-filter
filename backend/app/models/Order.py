from sqlalchemy import Column, Integer, String, ForeignKey
from app.core.database import Base


class Order(Base):
    __tablename__ = "orders"

    id = Column(Integer, primary_key=True, index=True)

    order_number = Column(String(100))

    order_status = Column(String(50))

    product_id = Column(
        Integer,
        ForeignKey("products.id")
    )

    supplier_id = Column(
        Integer,
        ForeignKey("suppliers.id")
    )

    vendor_id = Column(
        Integer,
        ForeignKey("vendors.id")
    )