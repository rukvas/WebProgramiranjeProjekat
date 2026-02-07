from flask import Blueprint, jsonify
from models import Product

products_bp = Blueprint("products", __name__)


@products_bp.route("", methods=["GET"])
def list_products():
    products = Product.query.order_by(Product.created_at.desc()).all()
    return jsonify(
        [
            {
                "id": p.id,
                "name": p.name,
                "price": p.price_float,
                "description": p.description or "",
                "imageUrl": p.image_url,
                "stock": p.stock,
            }
            for p in products
        ]
    )
