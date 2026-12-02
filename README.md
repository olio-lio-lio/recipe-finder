# Recipe Finder

**Author:** Annina Vento

## 1. Project Description

Recipe Finder is a web application that helps users discover recipes by searching for meal names or ingredients. The application uses TheMealDB API to retrieve recipe information and displays the results in a simple, responsive, and user-friendly interface.

Users can browse matching recipes, view their ingredients and measurements, and read cooking instructions.

## 2. Project Plan

### Project Idea

The idea of this project is to create an easy-to-use recipe search application. Users can enter a meal name or ingredient and find recipes using information retrieved from an external API.

### Intended Users

The application is intended for anyone looking for cooking inspiration, meal ideas, or recipe instructions.

### Planned Features

- Search for recipes by name or ingredient.
- Display matching recipes with images and titles.
- View detailed recipe information.
- Display ingredients and measurements.
- Display cooking instructions.
- Show the recipe category and country of origin.
- Provide messages when no recipes are found or an error occurs.
- Allow users to return to the search results.

### Wireframe

The wireframe illustrates the planned layout of the application, including the search area, recipe results, and recipe details.

<img width="887" height="579" alt="wireframe" src="https://github.com/user-attachments/assets/e0ba9c2b-ad12-46a0-ac7f-6aa7dfeb2776" />



## 3. Project Links

- **Published application:** https://recipe-findrr.netlify.app/
- **GitHub repository:** https://github.com/olio-lio-lio/recipe-finder
- **Demo video:** Add your video link here after publishing it.

## 4. About the Application

Recipe Finder retrieves recipe information from TheMealDB API. Users enter a search term, and the application displays matching recipes.

Each result includes a recipe image, title, and a button for viewing more information. Selecting the button displays the recipe's ingredients, measurements, category, country of origin, and cooking instructions.

## 5. Technologies Used

- **HTML5:** Provides the structure of the application.
- **CSS3:** Defines the appearance and styling.
- **JavaScript:** Handles application logic and data processing.
- **jQuery:** Handles event listeners, AJAX requests, and DOM manipulation.
- **Bootstrap 5:** Provides responsive layout and interface components.
- **TheMealDB API:** Supplies recipe information.

## 6. Main Features

### Recipe Search

Users can search for recipes by entering a meal name or ingredient. The application sends an AJAX request to TheMealDB API and displays matching results.

### Recipe Results

Recipes are displayed as cards containing an image, title, and View Recipe button.

### Recipe Details

Users can open a recipe to see its ingredients, measurements, category, country of origin, and cooking instructions.

### Navigation and User Feedback

Users can return to the search results using the Back to Results button. The application also displays messages while searching and when no results are found or an error occurs.

### Responsive Design

Bootstrap 5 and custom CSS help the application adapt to different screen sizes.

## 7. How to Use the Application

1. Open the published Recipe Finder website.
2. Enter a meal name or ingredient in the search field.
3. Click the Search button.
4. Browse the matching recipe cards.
5. Click View Recipe to see the full recipe.
6. Click Back to Results to return to the search results.

An internet connection is required to retrieve recipes from the external API.

## 8. Running the Project Locally

1. Download or clone the GitHub repository.
2. Open the project folder.
3. Open `index.html` in a web browser.
4. Make sure you have an internet connection so the external libraries and recipe API can load.



## 9. Testing

The application was tested by performing recipe searches, opening recipe details, and returning to the search results.

Testing also included checking how the application responds to empty searches and unsuccessful searches.


### Homepage

The homepage displays the Recipe Finder application and its search field.

<img width="731" height="531" alt="homepage" src="https://github.com/user-attachments/assets/275727bd-bd49-4b9a-9bf6-0745ebea3384" />



### Search Results

The search results display matching recipes with images, titles, and View Recipe buttons.

<img width="776" height="707" alt="search-results" src="https://github.com/user-attachments/assets/9bc9f838-dafc-4c7c-95ec-f4ea265a1298" />



### Recipe Details

The recipe details page displays the selected recipe, ingredients, measurements, and cooking instructions.

<img width="585" height="818" alt="recipe-details" src="https://github.com/user-attachments/assets/fe65c0bc-7c8d-4c62-8e10-4a6e079f4386" />




## 10. Challenges and Learning Outcomes

During this project, I practised using JavaScript libraries and connecting a web application to an external API.

I learned how to use jQuery to handle user interactions, make AJAX requests, and update webpage content dynamically.

I also gained experience using Bootstrap 5 to create a responsive interface and publishing a website using GitHub and Netlify.

## 11. AI Assistance

ChatGPT was used as a learning and support tool during the development of this project.

AI assistance included:
- Explaining JavaScript and jQuery concepts.
- Helping understand AJAX requests and API responses.
- Supporting code formatting and comments.
- Helping identify and resolve development issues.
- Providing guidance with project documentation and deployment.

The code was reviewed and tested during development so that I could understand how the application works and explain its functionality.

## 12. Sources and Acknowledgements

- **TheMealDB API:** https://www.themealdb.com/api.php
- **Bootstrap:** https://getbootstrap.com/
- **jQuery:** https://jquery.com/
- **ChatGPT:** Used for learning support, explanations, and development guidance.

## 13. Known Limitations

The application requires an internet connection to load external libraries and retrieve recipe information.

The recipes displayed depend on the availability and information provided by TheMealDB API.

## 14. Demo Video

*Add the link to your published project demonstration video here.*

## 15. License

Add a license file and specify the selected license here if you choose to distribute the project under an open-source license.
