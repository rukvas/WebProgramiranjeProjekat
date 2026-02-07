from flask import Blueprint, request, jsonify
from models import db, Cart, CartItem, Order, OrderItem, token_required

checkout_bp = Blueprint("checkout", __name__)


@checkout_bp.route("", methods=["POST"])
@token_required
def checkout(current_user):
    cart = Cart.query.filter_by(user_id=current_user.id).first()
    if not cart or cart.items.count() == 0:
        return jsonify({"message": "Korpa je prazna."}), 400
    data = request.get_json() or {}
    address = (data.get("address") or "").strip() or None
    phone = (data.get("phone") or "").strip() or None
    total_price = 0
    order_items_data = []
    for ci in cart.items:
        p = ci.product
        if not p:
            continue
        price = float(p.price)
        qty = ci.quantity
        total_price += price * qty
        order_items_data.append({"product_id": p.id, "quantity": qty, "price": price})
    order = Order(
        user_id=current_user.id,
        total_price=total_price,
        address=address,
        phone=phone,
        status="completed",
    )
    db.session.add(order)
    db.session.flush()
    for oi in order_items_data:
        db.session.add(
            OrderItem(
                order_id=order.id,
                product_id=oi["product_id"],
                quantity=oi["quantity"],
                price=oi["price"],
            )
        )
    CartItem.query.filter_by(cart_id=cart.id).delete()
    db.session.commit()
    return (
        jsonify(
            {
                "message": "Kupovina uspešno završena. Hvala!",
                "order": {
                    "id": order.id,
                    "totalPrice": float(order.total_price),
                    "status": order.status,
                },
            }
        ),
        201,
    )
