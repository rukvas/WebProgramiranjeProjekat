from flask import Blueprint, request, jsonify
from models import db, Cart, CartItem, Product, token_required

cart_bp = Blueprint("cart", __name__)


def format_cart(cart):
    if not cart:
        return {"items": []}
    items = []
    for ci in cart.items:
        items.append(
            {
                "productId": {
                    "id": ci.product.id,
                    "name": ci.product.name,
                    "price": ci.product.price_float,
                    "description": ci.product.description or "",
                    "imageUrl": ci.product.image_url,
                    "stock": ci.product.stock,
                },
                "quantity": ci.quantity,
            }
        )
    return {"id": cart.id, "userId": cart.user_id, "items": items}  # userId za frontend


@cart_bp.route("", methods=["GET"])
@token_required
def get_cart(current_user):
    cart = Cart.query.filter_by(user_id=current_user.id).first()
    if not cart:
        cart = Cart(user_id=current_user.id)
        db.session.add(cart)
        db.session.commit()
    return jsonify(format_cart(cart))


@cart_bp.route("/add", methods=["POST"])
@token_required
def add_to_cart(current_user):
    data = request.get_json() or {}
    try:
        product_id = int(data.get("productId") or 0)
    except (TypeError, ValueError):
        return jsonify({"message": "ID proizvoda je obavezan."}), 400
    quantity = max(1, int(data.get("quantity") or 1))
    product = Product.query.get(product_id)
    if not product:
        return jsonify({"message": "Proizvod nije pronađen."}), 404
    if product.stock < quantity:
        return jsonify({"message": "Nema dovoljno na stanju."}), 400
    cart = Cart.query.filter_by(user_id=current_user.id).first()
    if not cart:
        cart = Cart(user_id=current_user.id)
        db.session.add(cart)
        db.session.commit()
    ci = CartItem.query.filter_by(cart_id=cart.id, product_id=product_id).first()
    if ci:
        new_qty = ci.quantity + quantity
        if product.stock < new_qty:
            return jsonify({"message": "Nema dovoljno na stanju."}), 400
        ci.quantity = new_qty
    else:
        ci = CartItem(cart_id=cart.id, product_id=product_id, quantity=quantity)
        db.session.add(ci)
    db.session.commit()
    cart = Cart.query.get(cart.id)
    return jsonify(format_cart(cart))


@cart_bp.route("/remove/<int:product_id>", methods=["DELETE"])
@token_required
def remove_from_cart(current_user, product_id):
    cart = Cart.query.filter_by(user_id=current_user.id).first()
    if not cart:
        return jsonify(format_cart(None))
    CartItem.query.filter_by(cart_id=cart.id, product_id=product_id).delete()
    db.session.commit()
    cart = Cart.query.get(cart.id)
    return jsonify(format_cart(cart))
