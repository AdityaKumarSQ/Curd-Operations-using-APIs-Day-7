 Day 7 — CRUD APIs & Express Middleware
Beyond basic CRUD — building structured, validated, and maintainable REST APIs.

 Project Overview
A Product Management REST API built using Node.js, Express.js, MongoDB, and Mongoose. This project focuses on resource management, request validation, centralized error handling, middleware, and efficient data retrieval.
 
 Tasks Completed
CRUD Operations — 10/10
- [x] Implement POST API to create a resource
- [x] Implement GET API to retrieve resources
- [x] Implement PUT API to update a resource
- [x] Implement DELETE API to remove a resource
- [x] Validate incoming requests using middleware
- [x] Handle database errors in API responses
- [x] Implement try-catch error handling
- [x] Test APIs using Postman
- [x] Implement pagination for GET requests
- [x] Implement sorting and filtering
Express Middleware — 5 tasks completed
- [x] Understand middleware and the Express request lifecycle
- [x] Create custom request logging middleware
- [x] Integrate Morgan for HTTP request logging
- [x] Implement centralized error-handling middleware
- [x] Parse JSON and URL-encoded request bodies
 Key Features
Feature	Purpose
CRUD APIs	Create, retrieve, update, and delete products
Validation	Reject invalid incoming data
Pagination	Retrieve records in manageable batches
Sorting	Retrieve records in a specified order
Filtering	Retrieve records matching query conditions
Request logging	Monitor incoming HTTP requests
Error handling	Return controlled API error responses
Body parsing	Process JSON and URL-encoded payloads


 Request Lifecycle
Client Request
      ↓
Request Logging & Body Parsing
      ↓
Route & Request Validation (where required)
      ↓
Controller
      ↓
MongoDB / Mongoose
      ↓
API Response

Errors → Centralized Error Handler
 API Testing
The APIs were tested using Postman, including CRUD operations, request validation, pagination, sorting, and filtering.
 Training Progress
Module	Completed
CRUD Operations	10/10
Express Middleware	5/10
Total	15/20 (75%)


Day 7 — 15 listed tasks completed.

From basic endpoints to structured backend engineering — one API at a time. 