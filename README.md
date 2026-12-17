# IDX-Exchange_SDE

This is a full-stack real estate property search application that allows users to browse, filter, and explore property listings. The application provides detailed property information, photo browsing, open house information, Google Maps integration, pagination, and locally persisted favorite properties.

The frontend is built with React, while the backend uses Node.js and Express to expose REST API endpoints backed by a MySQL real estate database.

## Features

- Browse real estate property listings
- Filter properties by:
  - City
  - ZIP code
  - Minimum price
  - Maximum price
  - Bedrooms
  - Bathrooms
- Paginate through property results
- View detailed information for individual properties
- Browse multiple listing photos with a property card carousel
- View property photos through a thumbnail gallery and full-screen lightbox
- Navigate lightbox photos using previous and next controls
- Close the lightbox by clicking outside the image or pressing Escape
- View property locations using Google Maps
- Open property directions in Google Maps
- View scheduled open houses, including dates, times, and remarks
- Save and remove favorite properties
- Persist favorites across page refreshes using `localStorage`
- Handle invalid property IDs and rendering errors gracefully

## Screenshot

Add a screenshot of the running application here.

```text
TODO: Add project screenshot
```

For example, a screenshot can be stored in:

```text
docs/images/property-listings.png
```

and displayed with:

```markdown
![IDX Exchange property listings](docs/images/property-listings.png)
```

## Tech Stack

### Frontend

- React - 19.3.1
- React Router - 6.30.6
- React Testing Library - 16.3.3
- Jest DOM - 6.9.1
- PropTypes - 15.8.1
- React Scripts - 5.0.1
- JavaScript 
- HTML/CSS
- Google Maps Embed API

### Backend

- Node.js - 25.9.0
- Express - 5.2.1
- MySQL - 8.4.11
- `mysql2/promise` - 3.24.5
- Jest - 30.5.2
- Supertest - 7.3.2
- dotenv - 18.0.5

### Development Tools

- npm - 11.19.1
- Docker - 29.8.1
- Git
- ESLint

## Project Structure

```text
project/
├── .github/
│   └── pull_request_template.md
├── backend/
│   ├── routes/
│   │   └── properties.js
│   ├── db.js
│   ├── server.js
│   ├── package.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   ├── client.js
│   │   │   └── client.test.js
│   │   ├── components/
│   │   │   ├── ErrorBoundary.js
│   │   │   ├── Pagination.js
│   │   │   ├── Pagination.test.js
│   │   │   ├── PropertyCard.js
│   │   │   ├── PropertyFilters.js
│   │   │   ├── PropertyFilters.test.js
│   │   │   ├── PropertyImageCarousel.js
│   │   │   ├── PropertyImageGallery.js
│   │   │   └── PropertyMap.js
│   │   ├── hooks/
│   │   │   └── useFavorites.js
│   │   ├── pages/
│   │   │   ├── FavoritesPage.js
│   │   │   ├── ListingsPage.js
│   │   │   └── PropertyDetailPage.js
│   │   ├── utils/
│   │   │   └── propertyUtils.js
│   │   └── App.js
│   ├── .env
│   └── package.json
├── .gitignore
└── README.md
```

## Local Setup

### Prerequisites

Before running the application, install:

- Git
- Node.js and npm
- Docker Desktop
- A Google Cloud account for the Google Maps Embed API

You will also need access to the project's MySQL real estate dataset.

### 1. Clone the Repository

```bash
git clone https://github.com/nivedha-b/IDX-Exchange_SDE.git
cd IDX-Exchange_SDE
```

### 2. Install Backend Dependencies

Navigate to the backend:

```bash
cd backend
npm install
```

### 3. Configure the Backend Environment

Create:

```text
backend/.env
```

Add the database configuration required by `db.js`.

```text
DB_HOST=localhost
DB_PORT=3306
DB_USER=<database-user>
DB_PASSWORD=<database-password>
DB_NAME=rets
```

Do not commit `.env` files to Git.

### 4. Set Up MySQL

The project uses MySQL 8 running in Docker. The SQL files required by the application are included in the `database/` directory.

Make sure Docker Desktop is running before continuing.

#### Create the MySQL Container

From the project root, create the development MySQL container:

```bash
docker run --name idx-mysql-local \
  -e MYSQL_ROOT_PASSWORD=<your-password> \
  -e MYSQL_DATABASE=rets \
  -p 3306:3306 \
  -d mysql:8
```

Replace `<your-password>` with the MySQL root password you want to use locally. Use the same password for `DB_PASSWORD` in `backend/.env`.

This command:

- Creates a container named `idx-mysql-local`
- Creates the `rets` database
- Exposes MySQL on local port `3306`
- Runs MySQL 8

Verify that the container is running:

```bash
docker ps
```

If the container already exists but is stopped, start it with:

```bash
docker start idx-mysql-local
```

#### Import the Database Files

The application uses the following SQL files:

```text
database/
├── rets_property.sql
└── rets_openhouse.sql
```

From the project root, import the property data:

```bash
docker exec -i idx-mysql-local mysql -u root -p<your-password> rets < database/rets_property.sql
```

Then import the open house data:

```bash
docker exec -i idx-mysql-local mysql -u root -p<your-password> rets < database/rets_openhouse.sql
```

There must be no space between `-p` and the password in the import commands above.

#### Verify the Database

Open MySQL inside the container:

```bash
docker exec -it idx-mysql-local mysql -u root -p
```

Enter the password you chose when prompted.

Select the database:

```sql
USE rets;
```

Then verify that the required tables were imported:

```sql
SHOW TABLES;
```

The database should include:

```text
rets_property
rets_openhouse
```

Exit MySQL when finished:

```sql
exit;
```

### 5. Start the Backend

From `backend/`:

```bash
npm start
```

The Express server runs on:

```text
http://localhost:5000
```

### 6. Install Frontend Dependencies

In another terminal:

```bash
cd frontend
npm install
```

### 7. Configure Google Maps

In Google Cloud Console:

1. Create or select a Google Cloud project.
2. Go to **APIs & Services → Library**.
3. Enable the **Maps Embed API**.
4. Go to **APIs & Services → Credentials**.
5. Create an API key.
6. Restrict the key to the Maps Embed API.
7. Add an HTTP referrer restriction for the local frontend, such as:

```text
http://localhost:3000/*
```

Create:

```text
frontend/.env
```

Add:

```text
REACT_APP_GOOGLE_MAPS_API_KEY=<your-api-key>
```

React must be restarted after changing `.env`.

### 8. Start the Frontend

From `frontend/`:

```bash
npm start
```

The application runs at:

```text
http://localhost:3000
```

The frontend development proxy forwards API requests to:

```text
http://localhost:5000
```

## Architecture

The application follows a client-server architecture.

```text
React Frontend
      |
      | HTTP requests
      v
Express REST API
      |
      | parameterized SQL
      v
MySQL Database
```

### Frontend

The React frontend is separated by responsibility:

- `api/` contains functions for communicating with the backend API.
- `components/` contains reusable UI components.
- `pages/` contains route-level views.
- `hooks/` contains reusable React state logic such as favorites.
- `utils/` contains reusable formatting and parsing helpers.

`ListingsPage` retrieves paginated property results and manages filtering and pagination.

`PropertyDetailPage` retrieves an individual property's information and open houses.

`FavoritesPage` displays properties saved through the `useFavorites` custom hook.

### Backend

The Express backend exposes REST endpoints under `/api`.

Property routes dynamically build parameterized SQL queries based on the filters supplied by the client. Parameterized values are kept separate from SQL conditions to avoid directly interpolating user input into SQL statements.

The backend communicates with MySQL through a `mysql2/promise` connection pool.

## API Reference

The backend is available locally at:

```text
http://localhost:5000
```

### Health Check

#### `GET /api/health`

Checks whether the backend is running.

Example request:

```http
GET /api/health
```

Successful response (`200 OK`):

```json
{
  "status": "ok",
  "database": "connected"
}
```

If the database connection fails, the endpoint returns `500 Internal Server Error`:

```json
{
  "status": "error",
  "database": "disconnected"
}
```

---

### Get Properties

#### `GET /api/properties`

Returns paginated property listings.

Supported query parameters:

| Parameter | Description |
|---|---|
| `city` | Filter by city |
| `zipcode` | Filter by ZIP code |
| `minPrice` | Minimum property price |
| `maxPrice` | Maximum property price |
| `beds` | Minimum/required bedroom filter used by the API |
| `baths` | Minimum/required bathroom filter used by the API |
| `limit` | Maximum number of results returned |
| `offset` | Number of results to skip |

Example request:

```http
GET /api/properties?city=San%20Jose&minPrice=500000&maxPrice=1500000&beds=3&baths=2&limit=20&offset=0
```

Example response structure:

```json
{
  "total": 123,
  "limit": 20,
  "offset": 0,
  "results": [
    {
      "L_ListingID": "1118383115",
      "L_Address": "Example Address",
      "L_City": "San Jose",
      "L_State": "CA",
      "L_SystemPrice": 950000,
      "L_Keyword2": 3,
      "LM_Dec_3": 2,
      "LM_Int2_3": 1800
    }
  ]
}
```

Invalid filter values return an error response rather than executing an invalid query.

---

### Get Property Detail

#### `GET /api/properties/:id`

Returns a single property identified by its listing ID.

Example request:

```http
GET /api/properties/1118383115
```

Example response structure:

```json
{
  "L_ListingID": "1118383115",
  "L_Address": "Example Address",
  "L_City": "San Jose",
  "L_State": "CA",
  "L_Zip": "95100",
  "L_SystemPrice": 950000,
  "L_Keyword2": 3,
  "LM_Dec_3": 2,
  "LM_Int2_3": 1800,
  "YearBuilt": 2005,
  "L_Remarks": "Property description...",
  "L_Photos": "[\"photo1.jpg\",\"photo2.jpg\"]",
  "LMD_MP_Latitude": 37.0,
  "LMD_MP_Longitude": -121.0
}
```

If the listing does not exist, the endpoint returns a `404` response.

---

### Get Property Open Houses

#### `GET /api/properties/:id/openhouses`

Returns the open houses associated with a property.

Example request:

```http
GET /api/properties/1118383115/openhouses
```

Example response structure:

```json
[
  {
    "id": 1,
    "L_ListingID": "1118383115",
    "OpenHouseDate": "2026-12-06",
    "OH_StartTime": "13:00:00",
    "OH_EndTime": "15:00:00",
    "all_data": "{\"OpenHouseRemarks\":\"Open house remarks\"}"
  }
]
```

The `all_data` field is stored as JSON text. The frontend parses it and reads `OpenHouseRemarks`.

If the property exists but has no scheduled open houses, the endpoint returns:

```json
[]
```

If the property itself does not exist, the endpoint returns `404`.

## Database Schema Summary

The application primarily uses two tables.

### `rets_property`

Stores property listing information.

Important columns include:

| Column | Purpose |
|---|---|
| `L_ListingID` | Property listing identifier |
| `L_Address` | Street address |
| `L_City` | City |
| `L_State` | State |
| `L_Zip` | ZIP code |
| `L_SystemPrice` | Listing price |
| `L_Keyword2` | Bedrooms |
| `LM_Dec_3` | Bathrooms |
| `LM_Int2_3` | Square footage |
| `YearBuilt` | Year constructed |
| `L_Remarks` | Property description |
| `L_Photos` | JSON-formatted array of photo URLs |
| `LMD_MP_Latitude` | Property latitude |
| `LMD_MP_Longitude` | Property longitude |

Indexes are used on commonly filtered fields. A composite index covering city, price, bedrooms, and bathrooms was also added to improve common multi-filter property searches.

### `rets_openhouse`

Stores open house information.

Important columns include:

| Column | Purpose |
|---|---|
| `id` | Open house identifier |
| `L_ListingID` | Listing associated with the open house |
| `OpenHouseDate` | Open house date |
| `OH_StartTime` | Start time |
| `OH_EndTime` | End time |
| `all_data` | JSON-formatted additional open house information |

### Relationship

`rets_property` and `rets_openhouse` are related through:

```text
rets_property.L_ListingID
             |
             v
rets_openhouse.L_ListingID
```

A property can have zero or more associated open houses.

## Testing

### Frontend Tests

From:

```text
frontend/
```

run:

```bash
npm test
```

To generate coverage:

```bash
npm test -- --coverage
```

Frontend testing uses Jest and React Testing Library.

Critical component tests cover:

- `PropertyFilters`
- `Pagination`
- `PropertyCard`

### Backend Tests

From:

```text
backend/
```

run:

```bash
npm test
```

To generate coverage:

```bash
npm test -- --coverage
```

Backend route tests use Jest and Supertest. The database pool is mocked so tests do not require a running MySQL instance.

Critical API tests cover:

- Property listing success and pagination
- Property filters and invalid inputs
- Property detail success, invalid IDs, and missing properties
- Open house success, empty results, and missing properties

## Performance Optimization

The property search endpoint uses database indexes to improve filtering performance.

A composite index was added for:

```text
L_City
L_SystemPrice
L_Keyword2
LM_Dec_3
```

For a representative city, price, bedroom, and bathroom filter query, MySQL's estimated rows examined decreased from:

```text
1,047 → 623
```

which represents approximately a **40.5% reduction**.

The selected index changed from the individual city index to the composite index, and the EXPLAIN output changed from `Using where` to `Using index condition`.

The Express request logger also records request duration in milliseconds.

## Favorites

Favorites are managed by the custom `useFavorites` React hook.

Favorite properties are stored in browser `localStorage`, allowing favorites to persist across page refreshes without requiring a user account.

The Favorites view displays only saved properties, and removing a favorite updates the view immediately.

## Error Handling

The application handles several failure scenarios:

- Invalid property IDs display an error instead of crashing the application.
- Invalid property photo JSON falls back safely rather than crashing a property card or gallery.
- Properties without open houses display `No open houses scheduled`.
- Maps are not rendered when required coordinates are unavailable.
- A React Error Boundary catches render errors and displays fallback UI.

## Known Issues

- Favorites are stored locally in the browser and are not synchronized between devices or user accounts.
- Property data depends on the quality and completeness of the source real estate dataset.
- Some listings may have missing or malformed photo data.
- Some listings may not contain coordinates and therefore cannot display an embedded map.
- Google Maps requires a valid Maps Embed API key and internet access.

## Future Improvements

Potential future improvements include:

- User authentication and account-based favorites
- Server-side favorites stored in the database
- Improved responsive/mobile styling
- Additional property search and sorting options
- More detailed property information
- Improved image loading and caching
- Automated deployment and CI/CD
- Expanded backend and frontend test coverage
- Improved accessibility and keyboard navigation

## Git Workflow

Commit messages follow the Conventional Commit format:

```text
type(scope): short description
```

Examples:

```text
feat(favorites): add persistent property favorites
refactor(utils): extract property formatting helpers
test(properties): add property route tests
docs(readme): document local project setup
```