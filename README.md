# SIT725_s226552415
Applied Software Engineering


# SIT725 Task 2.2P – Express Web Servers

## Description
This project demonstrates a basic web server built using Node.js and Express.

It serves a webpage from the public folder and provides API endpoints using GET requests.

## Features
- Express web server
- Static webpage served from the public folder
- Hello endpoint
- Addition API to add two numbers
- JSON responses
- Input validation

## Technologies
- Node.js
- Express.js
- HTML
- JavaScript

## How to Run

1. Clone the repository.
2. Install dependencies:

   npm install

3. Start the server:

   node server.js

4. Open http://localhost:3000 in your browser.

## API Endpoints

- GET /hello
- GET /add?num1=10&num2=20

Example response:

{
  "num1": 10,
  "num2": 20,
  "result": 30
}
