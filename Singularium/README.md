# Smart Task Analyzer

A web application that intelligently analyzes tasks and ranks them based on urgency, importance, effort, and dependencies.  
Built for the **Singularium Internship Assignment 2025**.

---

## 🚀 Features

- Priority scoring algorithm (0–100 score)
- Urgency + Importance + Effort + Dependency weighting
- Multiple prioritization strategies (Fastest Wins, High Impact, Deadline Driven)
- Optional custom weight sliders (sliders must total 1.0)
- Circular dependency detection
- Clear explanation for each score component
- Simple frontend with color-coded priority levels
- REST API built using Django REST Framework

---

## 🧠 How Prioritization Works

Each task includes:

| Field | Meaning |
|------|---------|
| id | Unique identifier |
| title | Task name |
| due_date | When it must be finished |
| estimated_hours | Effort required |
| importance | Importance (1 to 10) |
| dependencies | Tasks that must complete before this |

### Scoring Formula
score = 100 * (
urgency_weight * urgency_score
+importance_weight * importance_score
+effort_weight * effort_score
+dependency_weight * dependency_score
)

### Built-In Strategies

| Strategy | Urgency | Importance | Effort | Dependency | Use Case |
|---------|--------:|-----------:|------:|-----------:|----------|
| Smart Balance | 0.35 | 0.30 | 0.15 | 0.20 | Balanced output |
| Fastest Wins | 0.20 | 0.10 | 0.50 | 0.20 | Quick results |
| High Impact | 0.20 | 0.60 | 0.05 | 0.15 | Business value |
| Deadline Driven | 0.60 | 0.20 | 0.05 | 0.15 | Time-sensitive tasks |

Users may override with custom sliders 🎛

---

## ⚙️ Technology Stack

| Part | Tech |
|------|-----|
| Backend | Python, Django, Django REST Framework |
| Frontend | HTML, CSS, JavaScript |
| Database | SQLite |
| Testing | Django Test Framework |

---

## 📂 Project Structure

frontend/
├── index.html
├── script.js
└── styles.css
task_analyzer/
tasks/
README.md

python manage.py migrate
python manage.py runserver
