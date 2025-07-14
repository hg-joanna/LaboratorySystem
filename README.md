# CCAPDEV MCO Phase 2

Log in Details: 
- The following accounts are available: 
1) marr@dlsu.edu.ph  -  marr1
2) meia_go@dlsu.edu.ph  -  meia2
3) tremayne@dlsu.edu.ph - tremayne3
4) joanna_z_hong@dlsu.edu.ph - joanna4

# MCO2 Lab Reservation System

This guide will walk you through setting up and running the MCO2 Lab Reservation System. Please ensure you have downloaded all necessary project files before proceeding.

---

## 🚀 Getting Started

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

Ensure **MongoDB Community & Compass** and **Node.js** are installed on your device. This step outlines how to import the necessary data for the system to function.

#### Importing Data via MongoDB Compass

1.  **Connect to Local Host**: Open MongoDB Compass and connect to your local MongoDB instance.
2.  **Create Database**: Create a new database named `CCAPDEV`.
3.  **Create Collections**: Within the `CCAPDEV` database, create two new collections: `users` and `reservations`.
4.  **Import Data**: Import the corresponding **.json** data files found in your `/models` folder into their respective collections (`users.json` into `users` and `reservations.json` into `reservations`).

![MongoDB Compass Screenshot](mongodb.png)

#### Alternatively, Verify with `mongosh`

You can also verify your database setup using the `mongosh` command-line interface:

1.  Open your command prompt/terminal.
2.  Type `mongosh` and press Enter.
3.  Type `show dbs` to see your databases.
4.  Type `use CCAPDEV` to switch to your database.

![Setup Screenshot](setup.png)

### Step 3: Start the Server

To run the backend server, open a new command prompt (or terminal) in the **root folder** of the project and execute the following command:

```bash
node server.js
```

It should show the following statements in the command prompts:
    "Connected to MongoDB"
    "Server running at http://localhost:5000"

Open the http://localhost:5000 link. 

### Step 4: Run the Lab Reservation System

To launch the front-end application, open a new command prompt (or terminal) specifically in the `react-folder`. Execute the following command:

```bash
npm start
```

This should automatically open De Lab Salle’s login page in your browser. By this point, you should be able to navigate through the web application.