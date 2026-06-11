from sqlalchemy import Column, Integer, String
from app.core.database import Base


class Vendor(Base):
    __tablename__ = "vendors"

    id = Column(Integer, primary_key=True, index=True)

    vendor_name = Column(String(100))
    business_name = Column(String(100))
    mobile_number = Column(String(20))
    location = Column(String(100))
    status = Column(String(50))