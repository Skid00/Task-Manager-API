# Task Manager API

This project is a simple REST API built using Node.js and Express.
It allows users to create, update, view, and delete tasks.

## Features

* Create a task
* Get all tasks
* Get a task by ID
* Update a task
* Mark a task as done
* Delete a task
* Filter tasks by status (optional)
* Sort tasks by creation time (optional)

## Tech Stack

* Node.js
* Express.js

## How to Run the Project

1. Open terminal in the project folder

2. Install dependencies (npm install)

3. Start the server:

4. Open in browser: http://localhost:3000


## API Testing using Postman

### 1. Create Task (POST)

* Method: POST
* URL: http://localhost:3000/tasks
* Body → raw → JSON

json
{
  "title": "Complete assignment",
  "description": "Finish API task"
}

### 2. Get All Tasks (GET)

* Method: GET
* URL: http://localhost:3000/tasks


### 3. Get Task by ID

* Method: GET
* URL: http://localhost:3000/tasks/1


### 4. Update Task (PUT)

* Method: PUT
* URL: http://localhost:3000/tasks/1
* Body → raw → JSON

json
{
  "title": "Updated Task",
  "description": "Updated description"
}

### 5. Mark Task as Done

* Method: PATCH
* URL: http://localhost:3000/tasks/1/done

### 6. Delete Task (DELETE)

* Method: DELETE
* URL: http://localhost:3000/tasks/1

## Notes

* Data is stored in memory only
* No database is used
* Restarting the server will reset all tasks
