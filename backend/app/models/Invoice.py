from sqlalchemy import Column, Integer, String, ForeignKey
from app.core.database import Base


class Invoice(Base):
    __tablename__ = "invoices"

    id = Column(Integer, primary_key=True, index=True)

    invoice_number = Column(String(100))

    invoice_status = Column(String(50))

    order_id = Column(
        Integer,
        ForeignKey("orders.id")
    )