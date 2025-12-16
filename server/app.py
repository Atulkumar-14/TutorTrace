import os
import joblib
import numpy as np
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from sentence_transformers import SentenceTransformer
from sklearn.metrics.pairwise import cosine_similarity
from google import genai
from dotenv import load_dotenv

load_dotenv()
API_KEY = os.getenv("GEMINI_API_KEY")

PLAYLIST_LINK = "https://www.youtube.com/show/VLPLFs4vir_WsTwCrTf_-NjTgt1foROcMC18?sbp=KgtVanRPR1BKMFVSTUAB"

class SearchRequest(BaseModel):
    question: str
    top_k: int = 3

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5174",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

MODEL_NAME = "BAAI/bge-m3"
_df = joblib.load("embeddings.joblib")
_model = SentenceTransformer(MODEL_NAME)
_client = genai.Client(api_key=API_KEY)

@app.post("/api/search")
def search(req: SearchRequest):
    try:
        query_embedding = _model.encode(req.question, convert_to_numpy=True)
        similarities = cosine_similarity(np.vstack(_df["embedding"]), [query_embedding]).flatten()
        idx = np.argsort(similarities)[-req.top_k:][::-1]
        idx.sort()
        top_df = _df.loc[idx]
        chunks = [
            {
                "title": row["title"],
                "start": int(row["start"]),
                "end": int(row["end"]),
                "text": row["text"],
            }
            for _, row in top_df.iterrows()
        ]
        prompt = f"""
You are an AI tutor.

Playlist name: Space Exploration
Playlist link: {PLAYLIST_LINK}

You are given transcript chunks extracted from videos in this playlist.
Each chunk contains:
video title
start time (seconds)
end time (seconds)
transcript text

Chunks:
{top_df[['title','start','end','text']].to_json(orient='records')}

User question:
{req.question}

Your task:
Answer the user’s question only using the provided chunks.
Clearly explain where the concept is taught, including:
video title
relevant start–end timestamps
reference to the playlist link
and at last after giving timestamps , using chunk, Give a brief, human-friendly explanation of the user query.
Answer in plain text only. Do not use markdown, headings, ###, or ***.
If the question is not related to space exploration or the playlist content, politely refuse to answer.
"""
        tutor_text = ""
        if API_KEY:
            response = _client.models.generate_content(model="gemini-2.5-flash", contents=prompt)
            tutor_text = getattr(response, "text", "") or str(response)
        else:
            tutor_text = "There is a problem with API key."
   
        return {
            "source_link": PLAYLIST_LINK,
            "chunks": chunks,
            "tutor": tutor_text,
        }
    except HTTPException:
        raise "something went wrong"
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app:app", host="0.0.0.0", port=8000,reload=True)