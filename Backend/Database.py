from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, sessionmaker
#връзка с базата
SQLALCHEMY_DATABASE_URL = "sqlite:///./database.db"
engine = create_engine(SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread":False}) #управлява връзката с базата данни
Session = sessionmaker(autocommit=False, autoflush=False, bind=engine) #функции с базата данни

class Base(DeclarativeBase):
    pass

class SessionLocal:
    pass
