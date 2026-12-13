
const input = document.getElementById("movie-input");
const clearButton = document.getElementById("clear-search");
const form = document.getElementById("recommendation-form");
const searchButton = document.getElementById("search-button");

// Show or hide the clear button
function updateClearButton() {
    if (input.value.trim() === "") {
        clearButton.style.display = "none";
    } else {
        clearButton.style.display = "block";
    }
}

// Update button when user types
input.addEventListener("input", updateClearButton);

// Clear the search box
clearButton.addEventListener("click", function () {
    input.value = "";
    updateClearButton();
    input.focus();
});

// Show loading message when searching
form.addEventListener("submit", function (event) {

    if (input.value.trim() === "") {
        event.preventDefault();
        alert("Please enter a movie name!");
        return;
    }

    searchButton.textContent = "Finding movies...";
    searchButton.disabled = true;

});

// Run once when the page loads
updateClearButton();
