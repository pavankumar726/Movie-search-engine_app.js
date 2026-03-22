# 🎬 Movie Search Engine

A modern, responsive web application for searching and exploring movies with an interactive user interface.

## Features

✨ **Search Functionality**

- Search movies by title
- Search by year
- Search by rating
- Search by description/overview
- Real-time result count display

🎯 **Sorting Options**

- Sort by rating (High to Low / Low to High)
- Sort by year (Newest / Oldest)
- Sort by title (A-Z)

📱 **Responsive Design**

- Works seamlessly on desktop, tablet, and mobile devices
- Beautiful gradient background with modern UI
- Smooth animations and hover effects

🎨 **User Interface**

- Clean and intuitive search interface
- Movie cards with poster images, title, year, and rating
- Click on any movie to see full details in a modal
- No results message when search yields no matches
- Reset button to clear all filters

## Project Structure

```
movie_search_engine_app.js/
├── index.html          # HTML structure
├── style.css           # Styling and responsive design
├── app.js              # Main JavaScript logic
├── mockData.js         # Movie database (40 movies)
└── README.md           # Documentation
```

## How to Use

1. **Open the Application**
   - Open `index.html` in any modern web browser

2. **Search for Movies**
   - Type a movie title, year, or rating in the search box
   - Click "Search" button or press Enter
   - Results update in real-time

3. **Sort Results**
   - Use the "Sort by" dropdown to arrange movies
   - Options include rating, year, and title sorting

4. **View Movie Details**
   - Click on any movie card to see full details
   - A modal popup will display complete information
   - Click the X or outside the modal to close

5. **Reset**
   - Click "Reset" to clear search and show all movies
   - Resets sorting to default (rating high to low)

## Movie Data

The app includes 40 popular movies including:

- Marvel Cinematic Universe films
- Classic Hollywood movies (The Godfather, The Shawshank Redemption)
- Sci-fi movies (Inception, Interstellar, The Matrix)
- And many more!

Each movie contains:

- ID
- Title
- Year of release
- IMDb rating
- Overview/description
- Poster image URL

## Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with gradients and animations
- **Vanilla JavaScript** - No frameworks required
- **Responsive Design** - Mobile-first approach

## Browser Compatibility

Works on all modern browsers:

- Chrome/Chromium
- Firefox
- Safari
- Edge

## Customization

### Add More Movies

Edit `mockData.js` and add new movie objects to the `mockMovies` array with the same structure.

### Change Colors

Modify the color values in `style.css`:

- Primary color: `#667eea`
- Secondary color: `#764ba2`
- Background gradient colors can be adjusted

### Modify Search Behavior

Edit the `performSearch()` function in `app.js` to change what fields are searchable or add new search criteria.

## Future Enhancements

- Integrate with a real movie API (TMDB, OMDb)
- Add favorite/watchlist functionality
- Implement advanced filters (genre, director, cast)
- Add pagination for large datasets
- Dark mode toggle
- Movie recommendations based on ratings
- User ratings and reviews

## License

Free to use and modify for personal and educational purposes.

---

Enjoy exploring movies! 🍿🎬
