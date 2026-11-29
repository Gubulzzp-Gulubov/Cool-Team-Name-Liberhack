from fastapi import APIRouter, Depends#-прави връзка с базата
from sqlalchemy.orm import Session
from Database import SessionLocal
from Models.Instruments import Instruments

router = APIRouter()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.get("/search")
def search_instruments(name: str, db: Session = Depends(get_db)):

    instruments = db.query(Instruments).filter(
        Instruments.name.ilike(f"%{name}%")
    ).all()

    return instruments
