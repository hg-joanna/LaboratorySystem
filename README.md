# CCAPDEV MCO

# Lab Reservation System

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