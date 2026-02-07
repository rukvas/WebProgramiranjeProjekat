from models import db, Product

SAMPLE_SNEAKERS = [
    {"name": "Nike Air Max 90", "price": 129.99, "description": "Klasične Nike patike za svakodnevno nošenje.", "image_url": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400", "stock": 15},
    {"name": "Adidas Ultraboost 22", "price": 149.99, "description": "Trkačke patike sa Boost tehnologijom.", "image_url": "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400", "stock": 10},
    {"name": "Puma RS-X", "price": 89.99, "description": "Retro dizajn, udobne za grad.", "image_url": "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400", "stock": 12},
    {"name": "New Balance 574", "price": 79.99, "description": "Univerzalne sportske patike.", "image_url": "https://images.unsplash.com/photo-1539185441755-769473a23570?w=400", "stock": 18},
    {"name": "Adidas Stan Smith", "price": 89.99, "description": "Teniske patike, minimalistički izgled.", "image_url": "https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=400", "stock": 14},
    {"name": "Converse Chuck Taylor", "price": 69.99, "description": "Večita klasika za sve prilike.", "image_url": "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=400", "stock": 25},
    {"name": "Nike Jordan 1 Low", "price": 119.99, "description": "Low verzija legendarnih Jordan 1.", "image_url": "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=400", "stock": 6},
    {"name": "Reebok Club C 85", "price": 84.99, "description": "Retro teniske, udobne i stilizovane.", "image_url": "https://images.unsplash.com/photo-1603808033192-082d6919d3e1?w=400", "stock": 11},
    {"name": "Asics Gel-Lyte III", "price": 134.99, "description": "Retro trkačke patike sa Gel amortizacijom.", "image_url": "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=400", "stock": 9},
    {"name": "Vans Old Skool", "price": 74.99, "description": "Kultni model sa side stripe detaljom.", "image_url": "https://images.unsplash.com/photo-1584735175097-719d848f8449?w=400", "stock": 16},
    {"name": "Nike Blazer Mid '77", "price": 94.99, "description": "Retro košarkaški izgled, srednja visina.", "image_url": "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=400", "stock": 13},
    {"name": "Adidas NMD_R1", "price": 139.99, "description": "Urban stil sa Boost podlogom.", "image_url": "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400", "stock": 7},
]

REMOVE_FROM_STORE = ["Nike Air Force 1", "Nike Dunk Low"]


def seed_products():
    try:
        removed = Product.query.filter(Product.name.in_(REMOVE_FROM_STORE)).delete()
        if removed:
            db.session.commit()
            print(f"Uklonjeno iz prodavnice: {removed} model(a).")
    except Exception as e:
        db.session.rollback()
        print("Seed (uklanjanje):", e)

    try:
        count = Product.query.count()
        if count == 0:
            for item in SAMPLE_SNEAKERS:
                db.session.add(Product(**item))
            db.session.commit()
            print(f"Dodato {len(SAMPLE_SNEAKERS)} patika u bazu.")
        else:
            added = 0
            for item in SAMPLE_SNEAKERS:
                if not Product.query.filter_by(name=item["name"]).first():
                    db.session.add(Product(**item))
                    added += 1
            if added:
                db.session.commit()
                print(f"Seed: dodato {added} novih patika.")
        print("Ukupno proizvoda u bazi:", Product.query.count())
    except Exception as e:
        db.session.rollback()
        print("Seed (dodavanje) GREŠKA:", e)
        raise
