const fs = require("fs");
const path = require("path");
const { v4: uuidv4 } = require("uuid");

const filePath = path.join(__dirname, "../data/users.json");

// Helper function
const readUsers = () => {
  const data = fs.readFileSync(filePath);
  return JSON.parse(data);
};

const writeUsers = (users) => {
  fs.writeFileSync(filePath, JSON.stringify(users, null, 2));
};

// GET /users
exports.getUsers = (req, res) => {
  let users = readUsers();

  const { search, sort, order } = req.query;

  // Search filter
  if (search) {
    users = users.filter(user =>
      user.name.toLowerCase().includes(search.toLowerCase())
    );
  }

  // Sorting
  if (sort) {
    users.sort((a, b) => {
      if (order === "desc") {
        return b[sort] > a[sort] ? 1 : -1;
      }
      return a[sort] > b[sort] ? 1 : -1;
    });
  }

  res.json(users);
};

// GET /users/:id
exports.getUserById = (req, res) => {
  const users = readUsers();
  const user = users.find(u => u.id === req.params.id);

  if (!user) return res.status(404).json({ message: "User not found" });

  res.json(user);
};

// POST /users
exports.createUser = (req, res) => {
  const users = readUsers();

  const newUser = {
    id: uuidv4(),
    name: req.body.name,
    email: req.body.email,
  };

  users.push(newUser);
  writeUsers(users);

  res.status(201).json(newUser);
};

// PUT /users/:id
exports.updateUser = (req, res) => {
  const users = readUsers();
  const index = users.findIndex(u => u.id === req.params.id);

  if (index === -1)
    return res.status(404).json({ message: "User not found" });

  users[index] = {
    ...users[index],
    name: req.body.name || users[index].name,
    email: req.body.email || users[index].email,
  };

  writeUsers(users);

  res.json(users[index]);
};

// DELETE /users/:id
exports.deleteUser = (req, res) => {
  let users = readUsers();

  const filteredUsers = users.filter(u => u.id !== req.params.id);

  if (users.length === filteredUsers.length)
    return res.status(404).json({ message: "User not found" });

  writeUsers(filteredUsers);

  res.json({ message: "User deleted successfully" });
};