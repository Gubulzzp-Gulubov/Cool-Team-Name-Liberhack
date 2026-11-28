from fastapi import FastAPI
from routers import Identification

app = FastAPI()

app.include_router(Identification.router, prefix="/auth")


