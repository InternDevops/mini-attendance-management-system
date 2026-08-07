from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import engine
from app import models
from routers import employee, login, user, attendance, dashboard

models.Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Attendance Management API",
    version="1.0.0"
)

origins = [
    "http://localhost:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(employee.router)
app.include_router(login.router)
app.include_router(user.router)
app.include_router(attendance.router)
app.include_router(dashboard.router)

@app.get("/")
def root():
    return {
        "message": "Attendance Management API Running"
    }