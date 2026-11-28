from Schemas import Users
from fastapi import FastAPI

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