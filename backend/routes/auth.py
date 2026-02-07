from flask import Blueprint, request, jsonify
from models import db, User, create_token

auth_bp = Blueprint("auth", __name__)


@auth_bp.route("/register", methods=["POST"])
def register():
    data = request.get_json() or {}
    email = (data.get("email") or "").strip().lower()
    password = data.get("password")
    if not email or not password:
        return jsonify({"message": "Email i lozinka su obavezni."}), 400
    if User.query.filter_by(email=email).first():
        return jsonify({"message": "Korisnik sa ovim email-om već postoji."}), 400
    user = User(email=email, role="user")
    user.set_password(password)
    db.session.add(user)
    db.session.commit()
    token = create_token(user.id)
    return (
        jsonify(
            {
                "message": "Registracija uspešna.",
                "token": token,
                "user": user.to_dict(),
            }
        ),
        201,
    )


@auth_bp.route("/login", methods=["POST"])
def login():
    data = request.get_json() or {}
    email = (data.get("email") or "").strip().lower()
    password = data.get("password")
    if not email or not password:
        return jsonify({"message": "Email i lozinka su obavezni."}), 400
    user = User.query.filter_by(email=email).first()
    if not user or not user.check_password(password):
        return jsonify({"message": "Pogrešan email ili lozinka."}), 401
    token = create_token(user.id)
    return jsonify(
        {
            "message": "Prijava uspešna.",
            "token": token,
            "user": user.to_dict(),
        }
    )
