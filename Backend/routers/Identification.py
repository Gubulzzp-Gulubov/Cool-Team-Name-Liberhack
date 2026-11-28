from pydantic import BaseModel, EmailStr
from fastapi import FastAPI

app = FastAPI()

class User(BaseModel):
    id : int
    username: str
    email: EmailStr
    password : str
    tags_offers: str
    tags_interests : str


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
        ...
    }

