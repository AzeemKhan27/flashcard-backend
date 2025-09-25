# Smart Flashcard Backend

A backend API for managing smart flashcards with automatic subject detection.

## Features
- Add flashcards with auto subject inference
- Get flashcards by mixed subjects
- Rule-based subject classification

## Tech Stack
- Node.js + Express
- MongoDB + Mongoose

## Project structure
```
flashcard-backend/
├── src/
│   ├── index.js
│   ├── routes/
│   │   └── flashcard.js
│   ├── models/
│   │   └── Flashcard.js
│   └── utils/
│       └── subjectDetector.js
├── package.json
├── README.md
└── .gitignore
```

## API Endpoints

### 1. Add Flashcard
`POST /flashcard`

Request:
```json
{
  "student_id": "stu001",
  "question": "What is Newton's Second Law?",
  "answer": "Force equals mass times acceleration"
}
```

Response:
```json
{
  "message": "Flashcard added successfully",
  "subject": "Physics"
}
```

### 2. Get Flashcards
`GET /get-subject?student_id=stu001&limit=5`

Response:
```json
[
  {
    "question": "What is Newton's Second Law?",
    "answer": "Force equals mass times acceleration",
    "subject": "Physics"
  },
  {
    "question": "What is photosynthesis?",
    "answer": "A process used by plants to convert light into energy",
    "subject": "Biology"
  }
]
```

## Setup (local)

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run MongoDB (locally or use a connection URI). By default code connects to mongodb://localhost:27017/flashcards

3. Start the server:
   ```bash
   npm start
   ```

Server will run at: `http://localhost:5000`

## Notes
- This project uses a simple rule-based subject detector (utils/subjectDetector.js).
- You can improve subject detection by replacing that module with an ML model or a third-party classifier.