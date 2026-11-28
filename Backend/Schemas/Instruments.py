from pydantic import BaseModel, EmailStr
from fastapi import FastAPI
from typing import Optional

app = FastAPI()

class PostCreate(BaseModel):
    users_id: str
    name: str
    type: str
    description: str
    price: float

class PostResponse(BaseModel):
    name: str
    type: str
    description: str
    price: float


class UpdatePost(BaseModel):
    users_id: str
    name: Optional[str] = None
    type: Optional[str] = None
    description: Optional[str] = None
    price: Optional[float] = None

    class Config:
        from_attributes = True