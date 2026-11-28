from Schemas import Users
from fastapi import FastAPI
from pydantic import BaseModel, EmailStr
import Database


app = FastAPI()

@app.post("/users")
def create_user(user: Users.User):
    return {
        "username" : user.username,
        "email" : user.email,
        "password" : user.password,
        "tags_offers" : user.tags_offers,
        "tags_interests" : user.tags_interests
    }

#трябва да види дали съществуват такива имейл и username в базата данни
@app.post("/login")
def login_user(email: EmailStr, password: str):
    return {

    }
