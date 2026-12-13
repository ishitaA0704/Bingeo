from flask import Flask, request, render_template
from recommender import recommend
app = Flask(__name__)

@app.route("/", methods=["GET", "POST"])
def home():
    recommendations = []
    selected_movie = ""
    error_message = ""
    if request.method == "POST":
        selected_movie = request.form.get("movie").strip()
        recommendations = recommend(selected_movie)
        if recommendations is None:
            error_message = f"No recommendations found for '{selected_movie}'. Please check the movie title and try again."

    return render_template("index.html", recommendations=recommendations, selected_movie=selected_movie, error_message=error_message)

if __name__ == "__main__":
    app.run(debug=True)