from sqlalchemy import Column, Integer, String, Float, ForeignKey
from database import Base

class Instruments(Base):
    __tablename__ = "instruments"

    id = Column(Integer, primary_key=True, index=True)
    users_id = Column(Integer, ForeignKey=True)
    name = Column(String, unique=True, index=True)
    type = Column(String, unique=True, index=True)
    description = Column(String, unique=True, index=True)
    price = Column(Float, primary_key=True, index=True)

