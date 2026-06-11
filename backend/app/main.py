from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.database import engine, Base

# Models
from app.models.Product import Product
from app.models.Supplier import Supplier
from app.models.Vendor import Vendor
from app.models.Order import Order
from app.models.Invoice import Invoice

# Routers
from app.routers.product import router as product_router
from app.routers.supplier import router as supplier_router
from app.routers.vendor import router as vendor_router
from app.routers.order import router as order_router
from app.routers.invoice import router as invoice_router
from app.routers.search import router as search_router


# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Search & Filter API",
    version="1.0.0"
)


# CORS
origins = [
    "http://localhost:5173"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


# Home Route
@app.get("/")
def home():
    return {
        "message": "Search Filter API Running Successfully"
    }


# Include Routers
app.include_router(product_router)
app.include_router(supplier_router)
app.include_router(vendor_router)
app.include_router(order_router)
app.include_router(invoice_router)
app.include_router(search_router)