# Assignment 1: BMI Calculator with Node.js & Express

**Name:** Ilya D.
**Group:** SE-2511

## Objective
Build a Node.js and Express web service that calculates BMI from user-submitted weight and height via HTTP routing.

## Steps
### 1.Project Setup
Initialized Node.js with `npm init -y` and installed Express (`npm install express`).
![Setup Screenshot](screenshots/setup.png)

### 2.Express Server and Middleware
Configured Express on port 3000 with `express.urlencoded({ extended: true })` and static file serving.
![Server Screenshot](screenshots/server.png)

### 3.Routes, BMI Calculation and input validation
Implemented `GET /` to serve the input form and `POST /calculate-bmi` with server-side validation for positive finite numbers. Calculated BMI using `weight / height²`, classified results into categories.
![Form Screenshot](screenshots/form.png)

### 4.UI Styling and Result
Applied responsive CSS with color-coded outputs.
![Result Screenshot](screenshots/result.png)

## Summary
Built a simple functional BMI calculator using HTTP GET/POST routing, request body parsing, client/server input validation, and UI styling.