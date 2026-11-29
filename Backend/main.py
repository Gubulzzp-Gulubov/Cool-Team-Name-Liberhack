from fastapi import FastAPI
from routers import auth
from Search_engine import router as search_router

app = FastAPI()

app.include_router(auth.router, prefix="/auth")
app.include_router(search_router, prefix="/instruments")

