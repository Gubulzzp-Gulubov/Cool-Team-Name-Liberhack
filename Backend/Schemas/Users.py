from pydantic import BaseModel, ConfigDict, Field, EmailStr

class User(BaseModel):
    username: str
    email: EmailStr
    password : str
    tags_offers: str
    tags_interests : str

#да направя за постовете

