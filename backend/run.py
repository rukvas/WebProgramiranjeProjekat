import os
import time
from flask import Flask, jsonify
from flask_cors import CORS

from config import Config
from models import db
from routes import register_blueprints


def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)
    db.init_app(app)
    register_blueprints(app)

    cors_origins = (os.environ.get("CORS_ORIGIN") or "http://localhost:5173").split(",")
    CORS(app, origins=[o.strip() for o in cors_origins], supports_credentials=True)

    @app.route("/api/health")
    def health():
        return jsonify({"ok": True})

    @app.errorhandler(Exception)
    def handle_error(e):
        print(e)
        return jsonify({"message": str(e) or "Greška na serveru."}), 500

    return app


app = create_app()


def wait_for_db():
    for _ in range(15):
        try:
            with app.app_context():
                db.session.execute(db.text("SELECT 1"))
            return True
        except Exception:
            time.sleep(2)
    return False


if __name__ == "__main__":
    with app.app_context():
        if not wait_for_db():
            print("Nije moguće povezati se na PostgreSQL.")
            exit(1)
        db.create_all()
        from seed import seed_products
        try:
            seed_products()
        except Exception as e:
            print("Seed nije uspeo:", e)
    port = int(os.environ.get("PORT", 5000))
    print("Server radi na http://localhost:" + str(port))
    app.run(host="0.0.0.0", port=port)
