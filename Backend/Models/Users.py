from sqlalchemy import ForeignKey, Column, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship
from database import Base

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True)
    username: Column[String]
    email: Column[String]
    password: ...
    tags_offers: Column[String]
    tags_interests: Column[String]



