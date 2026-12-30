# CampusPulse – AI Student Feedback Analyzer

CampusPulse is a web application for analyzing student feedback. It predicts
one of three sentiment labels—**Positive**, **Neutral**, or **Negative**—and
returns a college-related aspect and a short insight. The React dashboard
summarizes analyses made during the current browser session.

## Problem statement

Colleges receive feedback about teaching, facilities, events, and other campus
experiences. Reading every comment individually can make it difficult to see
overall sentiment and identify recurring topics. CampusPulse demonstrates a
small end-to-end workflow for classifying and reviewing that feedback.

## Project objectives

- Classify feedback into Positive, Neutral, or Negative using a trained
  scikit-learn model.
- Identify relevant campus aspects and return a concise insight.
- Present session-derived sentiment counts and feedback history in a dashboard.
- Keep the React application, Express API, and Python ML service as separate
  components.
- Report model performance and limitations transparently.

## Key features

- **Sentiment analysis:** TF-IDF features and Logistic Regression predict the
  required three-class mood.
- **Feedback aspect identification:** A separate keyword-pattern helper
  identifies matching aspects such as Teaching, Infrastructure, Events, and
  Facilities; it does not change the model's mood prediction.
- **Feedback insight:** Returns a short extractive summary based on the
  submitted text, not a generative AI response.
- **Analytics dashboard:** Displays counts, percentages, a sentiment
  distribution, and recent activity based on successful analyses in the
  current session.
- **Session-based history:** Shows all feedback analyzed in the current page
  session. History is held in React state, is not persisted, and resets when
  the page is reloaded.
- **No database:** The app does not store feedback in a database.

## Technology stack

| Area | Technologies |
| --- | --- |
| Frontend | React, JavaScript, CSS, `useState`, Fetch API, Vite |
| API backend | Node.js, Express, `express.json()`, CORS, `express.Router()` |
| ML service | Python, Flask |
| Model and data processing | Pandas, scikit-learn, TF-IDF, Logistic Regression, Joblib |

## System architecture

```text
React frontend
    → Express API (POST /analyze)
        → Flask ML service (POST /predict)
            → Trained TF-IDF + Logistic Regression pipeline
        ← Sentiment, aspect, and insight
    ← JSON response
```

The Express service validates the incoming feedback, forwards it to Flask, and
returns the analysis response to the frontend.

## Dataset

The training file is [`ml-service/data/student_feedback.csv`](./ml-service/data/student_feedback.csv).
It contains **195 manually prepared and labeled examples**:

| Label | Examples |
| --- | ---: |
| Positive | 65 |
| Neutral | 65 |
| Negative | 65 |
| **Total** | **195** |

The CSV columns are `feedback` and `mood`. The dataset is a small prepared
starter corpus; its examples are **not verified as student-collected
feedback**. The project does not document an external dataset source or
individual author attribution.

## Model training and evaluation

[`ml-service/train_model.py`](./ml-service/train_model.py) builds a scikit-learn
pipeline:

1. `TfidfVectorizer` lowercases text, uses word unigrams and bigrams, and
   applies sublinear term-frequency scaling.
2. `LogisticRegression` learns the Positive, Neutral, and Negative classes from
   the labeled feature vectors.

For evaluation, the script makes a stratified 75/25 train-test split using
`random_state=42`. With 195 examples, that produced **146 training examples**
and **49 testing examples**. The recorded held-out accuracy is **55.1%**;
macro precision was 0.5388, macro recall 0.5551, and macro F1-score 0.5426.
The script prints a classification report and confusion matrix. After
evaluation, it refits the pipeline on all 195 examples and saves it as
`ml-service/model.joblib` for predictions.

### Limitations

- The dataset is small and manually prepared, and its source is not externally
  documented.
- A single 49-example test split gives a limited estimate of performance.
- The 55.1% test accuracy is modest; predictions can be wrong, particularly
  for nuanced or mixed feedback.
- The aspect helper uses keyword patterns, and the insight is extractive. They
  should not be interpreted as deep semantic understanding.
- The app is a project demonstration, not a production decision-making system.

## Project structure

```text
CampusPulse/
├── README.md
├── .gitignore
├── .vscode/
│   └── settings.json
├── frontend/
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.js
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       ├── styles.css
│       └── components/
│           ├── AboutModelSection.jsx
│           ├── AnalyzeSection.jsx
│           ├── DashboardSection.jsx
│           ├── FeedbackHistorySection.jsx
│           ├── MoodBadge.jsx
│           └── Sidebar.jsx
├── backend/
│   ├── .env.example
│   ├── package.json
│   ├── package-lock.json
│   └── src/
│       ├── app.js
│       ├── server.js
│       └── routes/
│           └── analyze.js
└── ml-service/
    ├── app.py
    ├── insights.py
    ├── train_model.py
    ├── test_app.py
    ├── requirements.txt
    ├── model.joblib                 # Generated by training; gitignored
    └── data/
        └── student_feedback.csv
```

## Installation and execution on Windows

Open the project folder in VS Code. Run the following commands in **three
separate PowerShell terminals**, leaving each service running in its terminal.

### Prerequisites

- Node.js **20.19+** or **22.12+**. The frontend's locked Vite 7 version
  requires this range; although the backend package itself allows Node.js 18+,
  the complete application needs the newer Vite-compatible version.
- Python 3.11 or newer.
- npm, included with Node.js.

### Terminal 1: Flask ML service

From the project root:

```powershell
cd .\ml-service
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe train_model.py
.\.venv\Scripts\python.exe app.py
```

Training prints the evaluation metrics, evaluates the held-out split, then
trains the saved prediction pipeline on all 195 rows. The generated
`model.joblib` is local and gitignored. If it already exists and you do not
intend to retrain, you can start Flask directly with:

```powershell
.\.venv\Scripts\python.exe app.py
```

### Terminal 2: Express API

From the project root:

```powershell
cd .\backend
npm install
npm start
```

The defaults are port `3000`, frontend origin `http://localhost:5173`, and ML
service URL `http://127.0.0.1:5000`. These match the local setup. The Express
server reads process environment variables; it does **not** load `.env`
automatically. To override a default, set variables in this PowerShell
terminal before starting the API, for example:

```powershell
$env:PORT = "3000"
$env:FRONTEND_ORIGIN = "http://localhost:5173"
$env:ML_SERVICE_URL = "http://127.0.0.1:5000"
npm start
```

### Terminal 3: React frontend

From the project root:

```powershell
cd .\frontend
npm install
Copy-Item .env.example .env
npm run dev
```

Open the Vite URL, normally `http://localhost:5173`. Use `localhost` rather
than `127.0.0.1` with the default backend CORS origin. Vite loads the
frontend's `.env` file; `VITE_API_URL` defaults to `http://localhost:3000`.

### Tests and production build

After installing the ML requirements and training the model, run the ML service
tests from the `ml-service` folder:

```powershell
.\.venv\Scripts\python.exe -m unittest test_app.py
```

Build the frontend from the `frontend` folder:

```powershell
npm run build
```

The latest recorded verification ran five ML service tests successfully and
completed the Vite production build. The unit tests are API and feature checks;
some example sentences overlap the training dataset, so they are not an
independent generalization benchmark.

## API reference

### `POST /analyze`

Express accepts JSON with a non-empty `feedback` string of at most 2,000
characters, then forwards it to Flask.

**Request**

```http
POST http://localhost:3000/analyze
Content-Type: application/json
```

```json
{
  "feedback": "The teaching was excellent, but classroom facilities need improvement."
}
```

**Successful response**

```json
{
  "mood": "Neutral",
  "aspect": "Teaching and Facilities",
  "insight": "Teaching and Facilities: The teaching was excellent, but classroom facilities need improvement."
}
```

`mood` is the required sentiment field. `aspect` and `insight` are additional
fields. Invalid feedback is rejected with HTTP 400; ML service errors are
returned as gateway errors.
