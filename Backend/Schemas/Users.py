from pydantic import BaseModel, EmailStr
from fastapi import FastAPI

app = FastAPI()

class UserCreate(BaseModel):
    username: str
    email: EmailStr
    password: str
    tags_offers: str
    tags_interests : str

class UserLogin(BaseModel):
    password: str
    email: EmailStr

class UserResponse(BaseModel):
    id: int
    username: str
    email: EmailStr

#да направя за постовете

