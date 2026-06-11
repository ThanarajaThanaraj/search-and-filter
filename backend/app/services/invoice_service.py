from sqlalchemy.orm import Session
from app.models.Invoice import Invoice


def get_invoices(db: Session,
                 keyword: str = "",
                 page: int = 1,
                 limit: int = 10):

    query = db.query(Invoice)

    if keyword:
        query = query.filter(
            Invoice.invoice_number.ilike(f"%{keyword}%")
        )

    offset = (page - 1) * limit

    return query.offset(offset).limit(limit).all()


def create_invoice(db: Session, invoice):

    new_invoice = Invoice(**invoice.dict())

    db.add(new_invoice)
    db.commit()
    db.refresh(new_invoice)

    return new_invoice