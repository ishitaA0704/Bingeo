
# 🍿 BingeO – Movie Recommender

BingeO is a simple content-based movie recommendation system built using Python and Flask.

Enter a movie you enjoy, and BingeO recommends five movies with similar genres and tags. It uses machine learning techniques to compare movie content and find similar titles.

## ✨ Features

- Search for movies by title.
- Get five similar movie recommendations.
- Compare movies based on their genres and tags.
- View similarity scores for recommendations.
- Simple and responsive user interface.

## 🛠️ Technologies Used

- **Python** – Main programming language
- **Flask** – Backend web framework
- **Pandas** – Data handling and preprocessing
- **Scikit-learn** – TF-IDF vectorization and cosine similarity
- **HTML** – Webpage structure
- **CSS** – Styling and layout
- **JavaScript** – Frontend interactions

## 🧠 How It Works

BingeO uses a content-based filtering approach.

1. Movie data is loaded from the MovieLens dataset.
2. Genres and user tags are combined to create movie descriptions.
3. TF-IDF (Term Frequency–Inverse Document Frequency) converts the text into numerical vectors.
4. Cosine similarity compares the selected movie with other movies.
5. The five most similar movies are displayed as recommendations.

https://bingeo-1.onrender.com/

## 📂 Project Structure

```text
BINGEO/
│
├── app.py
├── recommender.py
├── requirements.txt
│
├── data/
│   ├── movies.csv
│   └── tags.csv
│
├── templates/
│   └── index.html
│
└── static/
    ├── style.css
    └── script.js
```

## 🚀 Running Locally

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_LINK
```

### 2. Open the project folder

```bash
cd BINGEO
```

### 3. Install the dependencies

```bash
pip install -r requirements.txt
```

### 4. Run the application

```bash
python app.py
```

### 5. Open in your browser

```text
http://127.0.0.1:5000/
```

## 📊 Dataset

This project uses the MovieLens Latest Small dataset provided by GroupLens.

Dataset: https://grouplens.org/datasets/movielens/latest/

## 📌 Note

The similarity percentage represents how similar two movies are based on their available genres and tags. It is not a prediction of how likely a user is to enjoy a movie.

## 👩‍💻 Author

Built as a practice project to explore Python, machine learning, Flask, and frontend development.
