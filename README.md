# MoviesDatabase API Documentation Summary

## API Overview

The **MoviesDatabase API** provides extensive and continuously updated data about **movies, TV shows, and actors**. It offers detailed information such as YouTube trailer URLs, awards, biographies, ratings, genres, and much more.  
The API contains over **9 million titles** (movies, series, and episodes) and **11 million actors, crew, and cast members**.  
New titles are updated weekly, and ratings and episode data are refreshed daily.  
This makes it ideal for developers building movie search tools, recommendation systems, or entertainment dashboards.

---

## API Version

**Version:** 1.0 (as per RapidAPI documentation)

---

## Available Endpoints

### Titles

| Endpoint                       | Description                                                     |
| ------------------------------ | --------------------------------------------------------------- |
| `/titles`                      | Returns multiple titles based on filters or sorting parameters. |
| `/x/titles-by-ids`             | Returns an array of titles by a list of IMDb IDs.               |
| `/titles/{id}`                 | Returns a single title by IMDb ID.                              |
| `/titles/{id}/ratings`         | Returns title ratings and vote count.                           |
| `/titles/series/{id}`          | Returns an array of episodes for a given series.                |
| `/titles/seasons/{id}`         | Returns the number of seasons for a series.                     |
| `/titles/series/{id}/{season}` | Returns episodes of a specific season for a given series.       |
| `/titles/episode/{id}`         | Returns details of a specific episode.                          |
| `/titles/x/upcoming`           | Returns a list of upcoming titles.                              |

### Search

| Endpoint                           | Description                                                 |
| ---------------------------------- | ----------------------------------------------------------- |
| `/titles/search/keyword/{keyword}` | Searches titles by keyword.                                 |
| `/titles/search/title/{title}`     | Searches titles by title or part of a title.                |
| `/titles/search/akas/{aka}`        | Searches titles by alternate names (exact, case-sensitive). |

### Actors

| Endpoint       | Description                                        |
| -------------- | -------------------------------------------------- |
| `/actors`      | Returns an array of actors with pagination.        |
| `/actors/{id}` | Returns detailed information for a specific actor. |

### Utils

| Endpoint                 | Description                                                     |
| ------------------------ | --------------------------------------------------------------- |
| `/title/utils/titleType` | Returns available title types.                                  |
| `/title/utils/genres`    | Returns available genres.                                       |
| `/title/utils/lists`     | Returns predefined lists (e.g., most popular, top rated, etc.). |

---

## Request and Response Format

### Request Example (GET)

```bash
GET https://moviesdatabase.p.rapidapi.com/titles
Headers:
  X-RapidAPI-Key: <YOUR_API_KEY>
  X-RapidAPI-Host: moviesdatabase.p.rapidapi.com
```

### Response Example

```bash
{
  "results": [
    {
      "id": "tt0111161",
      "titleText": { "text": "The Shawshank Redemption" },
      "primaryImage": { "url": "https://..." },
      "releaseYear": { "year": 1994 },
      "ratingsSummary": { "aggregateRating": 9.3, "voteCount": 2500000 },
      "genres": { "genres": [{ "text": "Drama" }] }
    }
  ],
  "page": 1,
  "next": 2,
  "entries": 10
}
```

---

## Authentication

The API requires authentication through RapidAPI headers. You must sign up on [RapidAPI](https://rapidapi.com/SAdrian/api/moviesdatabase) to obtain an API key.

Include the following headers in all requests:

```bash
X-RapidAPI-Key: YOUR_API_KEY
X-RapidAPI-Host: moviesdatabase.p.rapidapi.com
```

Example:

```bash
const options = {
  method: 'GET',
  headers: {
    'X-RapidAPI-Key': process.env.RAPIDAPI_KEY!,
    'X-RapidAPI-Host': 'moviesdatabase.p.rapidapi.com'
  }
};
```

---

## Error Handling

### Errors

| Error Code                  | Description                    | Possible Cause                                             |
| --------------------------- | ------------------------------ | ---------------------------------------------------------- |
| `400` Bad Request           | Invalid or missing parameters. | Incorrect query string or missing required path parameter. |
| `401` Unauthorized          | Missing or invalid API key.    | Not sending the X-RapidAPI-Key header.                     |
| `403` Forbidden             | Access denied.                 | API key lacks permission for this endpoint.                |
| `404` Not Found             | Resource not found.            | Incorrect IMDb ID or endpoint.                             |
| `429` Too Many Requests     | Rate limit exceeded.           | Too many requests in a short time frame.                   |
| `500` Internal Server Error | Server issue.                  | Temporary backend error; retry later.                      |

### Handling Errors

Wrap API calls in try/catch blocks and display user-friendly error messages.
Example:

```bash
try {
  const response = await axios.get(API_URL, options);
  console.log(response.data);
} catch (error) {
  console.error("Error fetching data:", error);
}
```

---

## Usage Limits and Best Practices

### Rate Limits

- Rate limits depend on the subscribed plan.

- Free-tier users have a limited number of requests per day.

### Best Practices

- Cache responses for popular queries to reduce API calls.

- Use pagination (page, limit) for large datasets.

- Handle empty or missing results gracefully in your UI.

- Filter data using query parameters (genre, year, list) to improve performance.

- Avoid excessive requests (especially in loops).

- Monitor rate limits to prevent throttling or temporary bans.

---

## Example Usage

```bash
import axios from "axios";

const API_URL = "https://moviesdatabase.p.rapidapi.com/titles";

const options = {
  headers: {
    "X-RapidAPI-Key": process.env.RAPIDAPI_KEY!,
    "X-RapidAPI-Host": "moviesdatabase.p.rapidapi.com"
  },
  params: {
    list: "most_pop_movies",
    limit: 5
  }
};

export async function fetchPopularMovies() {
  try {
    const response = await axios.get(API_URL, options);
    return response.data.results;
  } catch (error) {
    console.error("Error fetching movies:", error);
  }
}
```
