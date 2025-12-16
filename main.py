import joblib
from sentence_transformers import SentenceTransformer
import numpy as np
from sklearn.metrics.pairwise import cosine_similarity
from google import genai
from dotenv import load_dotenv
import os

load_dotenv()

api_key = os.getenv("GEMINI_API_KEY")



MODEL_NAME="BAAI/bge-m3"
df=joblib.load("embeddings.joblib")
model=SentenceTransformer(MODEL_NAME)

user_query=input("Ask a question about space exploration and related concepts:\n")

query_embedding=model.encode(user_query, convert_to_numpy=True)

similarites=cosine_similarity(np.vstack(df['embedding']),[query_embedding])

top_chunk=3
max_idx=np.argsort(similarites.flatten())[-top_chunk:][::-1]
max_idx.sort()
new_df=df.loc[max_idx]

link="https://www.youtube.com/show/VLPLFs4vir_WsTwCrTf_-NjTgt1foROcMC18?sbp=KgtVanRPR1BKMFVSTUAB"
prompt=f'''
You are an AI tutor.

I have embedded a YouTube playlist from the channel Kurzgesagt – In a Nutshell.
Playlist name: Space Exploration
Playlist link: {link}

You are given transcript chunks extracted from videos in this playlist.
Each chunk contains:

video title

start time (seconds)

end time (seconds)

transcript text

Chunks:
{new_df[['title','start','end','text']].to_json(orient='records')}

User question:
{user_query}

Your task:

Answer the user’s question only using the provided chunks.

Clearly explain where the concept is taught, including:

video title

relevant start–end timestamps

reference to the playlist link

Give a brief, human-friendly explanation of the concept using the chunk text.

Structure your answer clearly with sections (e.g., Where it’s explained, Explanation).
(Just use simple markdown for formatting,Bold titles, italic bullet points,
"Answer in plain text only. Do not use markdown, headings, ###, or ***.")
If the question is not related to space exploration or the playlist content, politely refuse to answer.
'''

client = genai.Client()

response = client.models.generate_content(
    model="gemini-2.5-flash", contents=prompt
)
print(response)
print(response.text)

