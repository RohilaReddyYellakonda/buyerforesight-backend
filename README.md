# BuyerForeSight Backend Assignment

## 🚀 User Management REST API

This project is a backend API built using Node.js and Express for managing users.

---

## 📌 Features

* Get all users
* Search users by name
* Sort users
* Get user by ID
* Create user
* Update user
* Delete user

---

## 🛠 Tech Stack

* Node.js
* Express.js
* UUID
* JSON file (data storage)

---

## 📁 Project Structure

buyerforesight-backend/
│
├── data/users.json
├── routes/userRoutes.js
├── controllers/userController.js
├── server.js
└── package.json

---

## ▶️ Run Locally

```bash
npm install
npm run dev
```

Server runs at:
http://localhost:5000

---

## 📡 API Endpoints

### GET /users

* Get all users
* Query params:

  * search
  * sort
  * order

Example:

```
/users?search=roh
/users?sort=name&order=asc
```

---

### GET /users/:id

Get user by ID

---

### POST /users

Create user

```json
{
  "name": "Rohila",
  "email": "rohila@gmail.com"
}
```

---

### PUT /users/:id

Update user

```json
{
  "name": "Updated Name"
}
```

---

### DELETE /users/:id

Delete user

---

## 🧪 Testing

Test using:

* Thunder Client (VS Code)
* Postman

---

## 👨‍💻 Author

Rohila Reddy
