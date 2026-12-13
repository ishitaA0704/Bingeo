import pandas as pd

movies = pd.read_csv("data/movies.csv")
tags = pd.read_csv("data/tags.csv")
df1 = pd.DataFrame(movies)
df2 = pd.DataFrame(tags)
df1.head()
df2.head()
df1.columns
df2.columns
df1.shape[0]
df2.shape[0]
movie_tags = tags.groupby("movieId")["tag"].agg(" ".join)
movies["genres"] = movies["genres"].str.replace("|", " ", regex=False)
movies["tags"] = movies["movieId"].map(movie_tags)
movies["tags"] = movies["tags"].fillna("")
movies["content"] = movies["genres"] + " " + movies["tags"]
print(movies[["title", "content"]].head())
