from fastapi import FastAPI
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import SessionLocal
from Models.Users import User
from Schemas.Users import UserCreate, UserResponse

app = FastAPI()

@app.post("/users")
def create_user(user: User):
    return {
        "username" : user.username,
        "email" : user.email,
        "password" : user.password,
        "tags_offers" : user.tags_offers,
        "tags_interests" : user.tags_interests
    }

@app.post("/login")
def login_user(email:EmailStr, password: str):
    return {
        
    }

