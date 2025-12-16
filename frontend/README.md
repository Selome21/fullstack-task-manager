# Full-Stack Task Manager App

A full-stack web application built with **FastAPI**, **PostgreSQL**, and **React (TypeScript)**.

## 🚀 Tech Stack

### Backend
- FastAPI
- SQLAlchemy
- Alembic
- PostgreSQL

### Frontend
- React
- TypeScript
- Vite

---

## ✨ Features
- Health check API
- Create / Read / Delete tasks
- Persistent PostgreSQL storage
- RESTful API
- Swagger UI

---

## 📂 Project Structure


---

## ⚙️ How to Run Locally

### Backend
```bash
cd backend
python -m venv .venv
source .venv/bin/activate  # Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
cd frontend
npm install
npm run dev
