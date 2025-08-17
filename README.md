
# Pollution Checker

A simple backend service built with **Node.js** and **Express** that integrates data from an external API to return the most polluted cities by country. The service normalizes city data, filters invalid entries, enriches with Wikipedia descriptions, and exposes REST API endpoints.

---

## 🚀 Platform & Tech Stack
- **Node.js**
- **Express**
- **Axios** (HTTP client for external APIs)
- **dotenv** (for environment variables)
- **node-cache** (for caching Wikipedia descriptions)

---

## ⚙️ Environment Variables

Create a `.env` file in the project root with the following values:

```env
API_USER=testuser
API_PASS=testpass
BASE_URL=https://be-recruitment-task.onrender.com
```

---

## 📦 Installation

Clone the repository and install dependencies:

```bash
npm install
```

---

## ▶️ Running the Project

Start the server using:

```bash
node src/index.js
```

The server will run on [http://localhost:3000](http://localhost:3000).

---

## 🌐 API Routes

### 1. Get polluted cities for the default country (Poland)

```
GET http://localhost:3000/api/cities
```

- Fetches polluted cities for **Poland (PL)** by default.

---

### 2. Get polluted cities for a specific country

```
GET http://localhost:3000/api/cities/:country
```

Example:

```
GET http://localhost:3000/api/cities/FR
```

- Fetches polluted cities for **France**.

---

## 📖 Notes
- Token-based authentication is handled automatically by the service. The login endpoint is called before fetching pollution data, and tokens are cached for reuse until expiry.
- Wikipedia summaries are cached in-memory for 24 hours to avoid rate limits.