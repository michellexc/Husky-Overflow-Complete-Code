# Project Setup Instructions

## 🚀 Steps to Build a Working Version

### ✅ Prerequisites

- Install [Node.js and NPM](https://nodejs.org/)
- Install [MongoDB](https://www.mongodb.com/try/download/community)
- Install an IDE (e.g., [VSCode](https://code.visualstudio.com/))
- Clone the repository to your local machine  

---

### 📦 Install the Code and Its Dependencies

1. Navigate to the root directory of the cloned repository and run `npm install`

---

## 🔧 Set Up Environment Variables

You’ll need to create `.env` files in both the `client` and `server` directories to configure the environment.

### 🧩 Client Environment Variables

1. Navigate to the `client` directory.
2. Create a file named `.env`.
3. Add the following line:

  `REACT_APP_SERVER_URL=http://localhost:8000`

### 🧩 Server Environment Variables

1. Navigate to the `server` directory.
2. Create a file named `.env`.
3. Add the following lines:

  `MONGODB_URI=mongodb+srv://cokerm:lFdfP5rZ2SZzUSpj@db-cs4530-spring25-111.e8uez.mongodb.net`

`CLIENT_URL=http://localhost:3000`

`PORT=8000`

---

## 🏃‍♂️ Start the Frontend and Backend

Follow these steps to launch both the server and client applications locally:

### ▶️ Start the Backend

1. Navigate to the `server` directory
2. Run `npm run start`

### ▶️ Start the Frontend

1. Navigate to the `client` directory
2. Run `npm run start`

The website will now open up in a web browser.
