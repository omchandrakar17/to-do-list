
# 📝 Client-Side Todo List Application

## Project Title

Client-Side Todo List Application

## Objective

Create a simple Todo List application that runs completely in the browser. Users can add, complete, delete, and filter tasks. Tasks are saved in `localStorage` so they persist across refreshes.

## Project Description

This is a basic Todo List application built with HTML, CSS, and JavaScript. Users can type a task into the input field and add it to the list. Tasks can be marked as completed using a checkbox, deleted, and filtered (All / Active / Completed). Data is stored in the browser using `localStorage`.

## Features

* Add new tasks using the input field
* Add tasks by clicking **Add Task** or pressing **Enter**
* Mark tasks as **completed** using a checkbox
* Delete tasks from the list
* Filter tasks: **All / Active / Completed**
* Tasks are saved in **localStorage**
* Responsive design for desktop and mobile

## Technologies Used

* HTML5 – Structure of the application
* CSS3 – Styling and responsive design
* JavaScript (Vanilla JS) – Application logic and task handling
* localStorage – Saving tasks in the browser

## How to Run the Project

1. Download or clone the project folder.
2. Open the project folder.
3. Double-click `index.html`.
4. The Todo List application will open in your browser.

No installation or additional software is required.

## Project Structure

```
todo-list-app
│
├── index.html
├── style.css
├── script.js
├── screenshots
│   ├── no-task.png
│   ├── task-added.png
│   ├── active-task.png
│   └── completed-task.png
└── README.md
```

## Screenshots

### No Task

![alt text](screenshot/No-task.png)

### Task Added

![alt text](screenshot/Task-added.png)

### Active Task

![alt text](screenshot/Active-Task.png)

### Completed Task

![alt text](screenshot/Completed-Task.png)

## Challenges Faced

Storing and retrieving tasks using `localStorage` was a key challenge. Converting JavaScript objects into JSON format using `JSON.stringify()` and `JSON.parse()` was necessary for saving and loading tasks correctly.

Updating the task list dynamically in the DOM when tasks are added, completed, or deleted was another focus.

## Future Improvements

* Edit task feature
* Task priority levels
* Dark mode UI

## Conclusion

This project demonstrates how JavaScript interacts with the DOM and how `localStorage` can store data on the client side. It also reinforces HTML, CSS, and JavaScript skills by building a functional and responsive web application.
