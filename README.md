✈️ Airport API

This is a simple RESTful API built with Express.js, TypeORM, and SQLite.
It allows you to retrieve detailed information about airports, including their city and country.

🚀 Features

Fetch airport details by IATA code (e.g., AGR for Agra)

List all airports

Search airports by city or country

Uses SQLite as a lightweight database

Built with TypeScript for type safety

🛠️ Tech Stack

Node.js

Express.js

TypeORM

SQLite

TypeScript

⚡ Getting Started
1. Clone the Repository
git clone <your-repo-url>
cd airport-api

2. Install Dependencies
npm install

3. Run the Project
npm run dev

4. Build for Production
npm run build
npm start

📌 API Endpoints

GET /api/airport/:code → Get airport details by IATA code

Example:

GET http://localhost:3000/api/airport/AGR


GET /api/airports → Get all airports

GET /api/airports/search?city=Delhi → Search airports by city

GET /api/airports/search?country=India → Search airports by country