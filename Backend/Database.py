from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, sessionmaker

SQLALCHEMY_DATABASE_URL = "sqlite:///./Backend.db"
engine = create_engine(SQLALCHEMY_DATABASE_URL, connect_argument={"check_same_thread" :  False})
