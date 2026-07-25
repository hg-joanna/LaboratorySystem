# CCAPDEV MCO

# Lab Reservation System

The Lab Reservation System is a full-stack web application developed for managing laboratory reservations and user accounts. Built using React, Node.js, Express, and MongoDB, the system supports role-based access control for students, laboratory technicians, and administrators. Users must authenticate through valid accounts before accessing protected pages, preventing unauthorized access through direct URL manipulation.

This project was developed as part of the CCAPDEV course with an emphasis on secure web application development, user authentication, and reliable reservation management.

## Features

- User authentication and role-based access control
- Laboratory reservation management
- Administrator and laboratory technician account management
- Search functionality for reservations and records
- Input validation and error handling
- Error logging for application exceptions
- Responsive user interface built with React

## Technologies

- React
- Node.js
- Express.js
- MongoDB
- HTML
- CSS
- JavaScript

## Screenshots
<p align="center">
  <img src="https://github.com/user-attachments/assets/13169552-4b67-4f6b-80d6-881031a78d57" height="230" alt="Login Page"/>
  <img src="https://github.com/user-attachments/assets/a6f38f9b-bb6f-482a-a0cc-7717a91bf012" height="230" alt="Dashboard"/>
</p>

<p align="center">
  <img src="https://github.com/user-attachments/assets/34f943c9-57ef-4c5d-8243-678a036f4d9e" height="230" alt="Reservation Management"/>
  <img src="https://github.com/user-attachments/assets/aea0bca2-6c41-4881-9c11-4e1557175c20" height="230" alt="Search Feature"/>
</p>

<p align="center">
  <img src="https://github.com/user-attachments/assets/cc6f79c8-c895-4010-8e49-584a86fb8226" height="260" alt="Admin Management"/>
</p>

## Authors
- DELA CRUZ, GO, HONG, SALCEDO

----
## Getting Started
This guide will walk you through setting up and running the MCO2 Lab Reservation System. Please ensure you have downloaded all necessary project files before proceeding.

---

### Prerequisites

Before you begin, ensure you have the following installed on your system:

* **Node.js**: You can download it from the [official Node.js website](https://nodejs.org/).
* **MongoDB Community Server & Compass**: Download and install from the [MongoDB website](https://www.mongodb.com/try/download/community).

---

### Step 1: Install Dependencies

Navigate to the `react-folder` in your command prompt (or terminal) and run the following command to install all required packages:

```bash
npm install
```

### Step 2: Set Up Your Database

Ensure **MongoDB Community & Compass** and **Node.js** are installed to import the 'reservations' data.

#### Importing Data via MongoDB Compass

1.  **Connect to Local Host**: Open MongoDB Compass and connect to your local MongoDB instance.
2.  **Create Database**: Create a new database named `CCAPDEV`.
3.  **Create Collections**: Within the `CCAPDEV` database, create two new collections: `reservations` and `errors`.
4.  **Import Data**: Import the corresponding **.json** data file found in the `/data` folder into the collection (`reservations.json` into `reservations`).

![MongoDB Compass Screenshot](mongodb.png)

#### Alternatively, Verify with `mongosh`

You can also verify your database setup using the `mongosh` command-line interface:

1.  Open your command prompt/terminal.
2.  Type `mongosh` and press Enter.
3.  Type `show dbs` to see your databases.
4.  Type `use CCAPDEV` to switch to your database.

![Setup Screenshot](setup.png)

### Step 3: Start the Server

Before running the server, you may import sample user accounts open a new command prompt (or terminal) in the **root folder** of the project and execute the following commands:

```bash
node addAdmin.js
```
```bash
node addLabTech.js
```
```bash
node addStudents.js
```

To run the server, execute the command below in the same terminal:

```bash
node server.js
```

It should show the following statements in the command prompts:
    "Connected to MongoDB"
    "Server running at http://localhost:5000"


### Step 4: Run the Lab Reservation System

To launch the front-end application, use the same or open a new command prompt (or terminal) specifically in the `react-folder`. Execute the following command:

```bash
npm start
```

This should automatically open De Lab Salle’s login page in your browser. By this point, you should be able to navigate through the web application.

## Sample Accounts

After running the setup scripts (`addAdmin.js`, `addLabTech.js`, and `addStudents.js`), the following sample accounts are available for testing.

| Role | Email | Password |
|------|-------|----------|
| Administrator | `admin@dlsu.edu.ph` | `d1suSm1sk1_!@` |
| Laboratory Technician | `joanna_z_hong@dlsu.edu.ph` | `joanna432?` |
| Laboratory Technician | `meia_go@dlsu.edu.ph` | `meia245!` |
| Student | `marr@dlsu.edu.ph` | `marr123!` |
| Student | `tremayne@dlsu.edu.ph` | `tremayne321!` |
| Student | `juan@dlsu.edu.ph` | `delacruz012!` |
| Student | `jane@dlsu.edu.ph` | `doe098!` |

Alternatively, users may create a new student account through the registration page and log in using the newly created credentials.
> **Note:** These are sample accounts intended for local development and demonstration purposes only.

---
### UNIT TESTING

To run tests, open a new command prompt (or terminal) in the `react-folder`

```bash
npm test
```

In the case that there is a module not found error, for react-router-dom

```bash
npm install react-router-dom@6
```
