# 📚 TutorTrace

**Ask a question. Jump to where it’s taught.**

TutorTrace is an **AI-powered tutor-style search system** that helps users find **exact moments inside long educational YouTube videos** where a concept is explained.  
Instead of generating answers from scratch, TutorTrace **locates and explains where the knowledge is taught**, using timestamps and transcript evidence.


---

![image 1](images/img1.png)

---

![image 2](images/img2.png)


---
## 🚀 What TutorTrace Does

- Transcribes long educational videos
- Splits transcripts into timestamped chunks
- Embeds chunks into a semantic vector space
- Matches user queries to relevant chunks
- Tells users:
  - **which video**
  - **what timestamp**
  - **how the concept is explained**
- Acts like a **guide/tutor**, not a chatbot

---

## 🧠 Project Motivation

Most AI tools *answer questions*, but don’t tell you **where the answer was learned**.

TutorTrace solves this by answering:

> *“Where in the videos is this topic taught?”*

This is especially useful for:
- Students revising lectures
- Learning from long playlists
- Navigating educational YouTube content
- Timestamp-based study and review

---

## 📌 Dataset & Content

- **Channel:** Kurzgesagt – In a Nutshell  
- **Playlist:** Space Exploration  
- **Content Type:** Educational science videos  
- **Scope:** Space, cosmology, physics, exploration  

TutorTrace only answers questions **related to the embedded playlist**.

---

## 🏗️ System Architecture

```text
Youtube Videos -> mp3 downloads using yt-dlp->Whisper Transcription ->timestamp chunks
                                                                            ↓
                                                                        BGE-M3 Embeddings
                                                                            ↓
                                                                        Cosine Similarity Search
                                                                            ↓
                                                                        AI Tutor explanation

```


---

## 🧩 Tech Stack

### Backend
- FastAPI
- Sentence-Transformers
- BGE-M3 Embeddings
- NumPy
- Joblib
- Scikit-learn
- Gemini / LLM API (for explanations)

### Frontend
- React
- Tailwind CSS
- Fetch / Axios

---

## 🔍 How It Works

1. Videos are transcribed using **Whisper**
2. Transcripts are split into chunks with timestamps
3. Each chunk is embedded using **BGE-M3**
4. User submits a question
5. The query is embedded using the same model
6. Cosine similarity finds the most relevant chunks
7. TutorTrace explains the concept and shows **where it’s taught**

---

