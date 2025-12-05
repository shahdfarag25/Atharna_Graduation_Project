from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from model import hybrid_recommend

app = FastAPI()


app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:8000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/recommend/{user_id}")
def recommend(user_id: int):
    recommendations = hybrid_recommend(user_id)
    return {"user_id": user_id, "recommendations": recommendations}
