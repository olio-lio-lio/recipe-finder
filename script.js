
$(document).ready(function () {

    // Clear the search field when the user clicks inside it
    $("#searchInput").focus(function () {
        $(this).val("");
    });

    // Listen for clicks on the Search button
    $("#searchButton").click(function () {

        // Get the search term
        let searchTerm = $("#searchInput").val().trim();

        // Check if the input is empty
        if (searchTerm === "") {
            $("#message").text("Please enter a recipe name!");
            $("#recipeResults").empty();
            $("#recipeDetails").empty();
            return;
        }

        // Display a loading message
        $("#message").text("Searching for recipes...");

        // Clear previous search results and recipe details
        $("#recipeResults").empty();
        $("#recipeDetails").empty();

        // Send an AJAX request to TheMealDB
        $.ajax({
            url: "https://www.themealdb.com/api/json/v1/1/search.php?s=" + encodeURIComponent(searchTerm),
            method: "GET",
            dataType: "json",

            // If the request succeeds
            success: function (response) {

                console.log(response);

                if (response.meals && response.meals.length > 0) {

                    // Display a success message
                    $("#message").text("Recipes found!");

                    // Loop through every recipe returned by the API
                    response.meals.forEach(function (meal) {

                        // Create a recipe card
                        let recipeCard = `
                            <div class="col-md-4">
                                <div class="card recipe-card h-100">

                                    <img
                                        src="${meal.strMealThumb}"
                                        class="card-img-top"
                                        alt="${meal.strMeal}"
                                    >

                                    <div class="card-body">
                                        <h5 class="card-title">
                                            ${meal.strMeal}
                                        </h5>

                                        <button
                                            class="btn btn-success view-recipe"
                                            data-id="${meal.idMeal}"
                                        >
                                            View Recipe
                                        </button>
                                    </div>

                                </div>
                            </div>
                        `;

                        // Add the card to the webpage
                        $("#recipeResults").append(recipeCard);

                    });

                } else {

                    // Display a message if no recipes are found
                    $("#message").text("No recipes found. Try another search.");

                }
            },

            // If the request fails
            error: function (xhr, status, error) {
                console.log("Error:", error);
                $("#message").text("Something went wrong. Please try again.");
            }
        });
    });

    // Use event delegation because recipe buttons are created dynamically
    $(document).on("click", ".view-recipe", function () {

        // Get the selected recipe ID
        let mealId = $(this).data("id");

        // Display a loading message
        $("#recipeDetails").html("<p>Loading recipe details...</p>");

        // Send an AJAX request to get the full recipe
        $.ajax({
            url: "https://www.themealdb.com/api/json/v1/1/lookup.php?i=" + mealId,
            method: "GET",
            dataType: "json",

            // If the request succeeds
            success: function (response) {

                // Check if a recipe was returned
                if (!response.meals || response.meals.length === 0) {
                    $("#recipeDetails").html("<p>Recipe not found.</p>");
                    return;
                }

                // Get the first recipe from the response
                let meal = response.meals[0];

                let ingredients = "";

                // Loop through the 20 possible ingredient fields provided by the API
                for (let i = 1; i <= 20; i++) {

                    let ingredient = meal["strIngredient" + i];
                    let measure = meal["strMeasure" + i];

                    if (ingredient && ingredient.trim() !== "") {
                        ingredients += `
                            <li>${measure || ""} ${ingredient}</li>
                        `;
                    }
                }

                // Split instructions into separate lines,
                // remove empty lines, and format them as paragraphs
                let instructions = meal.strInstructions
                    .split(/\r\n|\n|\r/)
                    .filter(function (instruction) {
                        return instruction.trim() !== "";
                    })
                    .map(function (instruction) {
                        return `<p>${instruction}</p>`;
                    })
                    .join("");

                // Create the full recipe details
                let recipeHTML = `
                    <div class="card recipe-card recipe-details-card p-4">

                        <h2 class="mb-3">${meal.strMeal}</h2>

                        <button class="btn btn-secondary mb-4 back-to-results">
                            Back to Results
                        </button>

                        <img
                            src="${meal.strMealThumb}"
                            class="img-fluid rounded mb-4"
                            alt="${meal.strMeal}"
                        >

                        <div class="recipe-information">
                            <p>
                                <strong>Category:</strong>
                                ${meal.strCategory || "Not available"}
                            </p>

                            <p>
                                <strong>Country:</strong>
                                ${meal.strArea || "Not available"}
                            </p>
                        </div>

                        <h4 class="mt-4 mb-3">Ingredients</h4>

                        <ul class="ingredients-list">
                            ${ingredients}
                        </ul>

                        <h4 class="mt-4 mb-3">Cooking Instructions</h4>

                        <div class="instructions">
                            ${instructions}
                        </div>

                    </div>
                `;

                // Display the recipe on the webpage
                $("#recipeDetails").html(recipeHTML);

                // Scroll down to the recipe details
                $("html, body").animate({
                    scrollTop: $("#recipeDetails").offset().top
                }, 600);
            },

            // If the request fails
            error: function (xhr, status, error) {
                console.log("Error:", error);
                $("#recipeDetails").html(
                    "<p>Could not load recipe details. Please try again.</p>"
                );
            }
        });
    });

    // Listen for clicks on the Back to Results button
    $(document).on("click", ".back-to-results", function () {

        // Scroll back to the recipe search results
        $("html, body").animate({
            scrollTop: $("#recipeResults").offset().top
        }, 600);
    });

});
