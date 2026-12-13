
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

movies = pd.read_csv("data/movies.csv")
tags = pd.read_csv("data/tags.csv")

movie_tags = tags.groupby("movieId")["tag"].agg(" ".join)

movies["genres"] = movies["genres"].str.replace("|", " ", regex=False)
movies["tags"] = movies["movieId"].map(movie_tags).fillna("")
movies["content"] = movies["genres"] + " " + movies["tags"]

vectorizer = TfidfVectorizer(stop_words="english")
tfidf_matrix = vectorizer.fit_transform(movies["content"])


def recommend(movie_title):

    matches = movies[
        movies["title"].str.contains(
            movie_title,
            case=False,
            na=False,
            regex=False
        )
    ]

    if matches.empty:
        return None

    movie_index = matches.index[0]

    similarity_scores = cosine_similarity(
        tfidf_matrix[movie_index],
        tfidf_matrix
    )[0]

    similar_movies = list(enumerate(similarity_scores))

    similar_movies = sorted(
        similar_movies,
        key=lambda x: x[1],
        reverse=True
    )

    recommendations = []

    for index, score in similar_movies:

        if index == movie_index:
            continue

        recommendations.append({
            "title": movies.iloc[index]["title"],
            "genres": movies.iloc[index]["genres"],
            "similarity": round(float(score) * 100, 1)
        })

        if len(recommendations) == 5:
            break

    return recommendations
