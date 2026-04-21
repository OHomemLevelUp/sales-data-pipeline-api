# Sales Data Pipeline API

A RESTful API built with Node.js and Express for processing, managing, and analyzing structured sales data.

This project simulates a data pipeline, allowing data ingestion, storage, and analytics through well-structured endpoints.

---

# Features

- CRUD operations for sales data
- Data persistence using JSON file
- Analytics endpoints:
  - Total revenue
  - Average ticket
  - Sales by category
- Layered architecture:
  - Routes → Controllers → Services → Data
- RESTful API design

---

## Technologies

- Node.js
- Express.js
- JavaScript (ES6)
- File System (fs)

---

## Project Structure

```
src/
├── controllers/
├── services/
├── routes/
├── data/
│   └── sales.json
└── app.js

server.js
```

---

## ▶️ How to Run

1. Clone the repository:

```bash
git clone <your-repo-url>
```

2. Install dependencies:

```bash
npm install
```

3. Start the server:

```bash
npx nodemon server.js
```

4. Open in browser:

```
http://localhost:3000
```

---

## API Endpoints

### Sales

| Method | Endpoint      | Description        |
|--------|--------------|--------------------|
| GET    | /sales       | Get all sales      |
| GET    | /sales/:id   | Get sale by ID     |
| POST   | /sales       | Create new sale    |
| PUT    | /sales/:id   | Update a sale      |
| DELETE | /sales/:id   | Delete a sale      |

---

### Analytics

| Method | Endpoint                | Description             |
|--------|-------------------------|-------------------------|
| GET    | /analytics/summary      | Get overall metrics     |
| GET    | /analytics/by-category  | Revenue by category     |

---

## Example Response

### GET /analytics/summary

```json
{
  "totalSales": 3,
  "totalRevenue": 8500,
  "averageTicket": 2833.33
}
```

---

## Purpose

This project demonstrates:

- Backend development skills
- REST API design
- Data processing logic
- Clean architecture (routes, controllers, services)

---

##  Future Improvements

- Database integration (MongoDB / PostgreSQL)
- Frontend dashboard
- Excel/CSV data ingestion
- Deployment (Render / Railway)

---

## Author

Pedro Alba