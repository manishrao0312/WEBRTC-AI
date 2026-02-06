from fastapi import FastAPI
from matcher import find_matches

app = FastAPI()

@app.get("/match/{user_id}")
def match_user(user_id: str):
    matches = find_matches(user_id)
    return {
        "user_id": user_id,
        "matches": matches
    }
