from sqlalchemy.orm import Session

from app.models.Product import Product
from app.models.Supplier import Supplier
from app.models.Vendor import Vendor


def global_search(db: Session, keyword: str):

    products = db.query(Product).filter(
        Product.product_name.ilike(f"%{keyword}%")
    ).all()

    suppliers = db.query(Supplier).filter(
        Supplier.supplier_name.ilike(f"%{keyword}%")
    ).all()

    vendors = db.query(Vendor).filter(
        Vendor.vendor_name.ilike(f"%{keyword}%")
    ).all()

    results = []

    for p in products:
        results.append({
            "id": p.id,
            "name": p.product_name,
            "type": "Product"
        })

    for s in suppliers:
        results.append({
            "id": s.id,
            "name": s.supplier_name,
            "type": "Supplier"
        })

    for v in vendors:
        results.append({
            "id": v.id,
            "name": v.vendor_name,
            "type": "Vendor"
        })

    return results