import express from "express";

const router = express.Router();
import { v4 as uuidv4 } from 'uuid';
uuidv4();

let users = [{ name: "karan" }];

// GET all users
router.get("/", (req, res) => {
  res.send(users);
});

router.delete("/:id", (req, res) => {
  const { id } = req.params; // ✅ get id properly
  users = users.filter((user) => user.id !== id); // ✅ remove from array

  res.send(`User with id ${id} deleted successfully`);
});

// POST add user
router.post("/", (req, res) => {
    const newUser = req.body;
   
    const userWithId = { ...newUser, id: uuidv4() };
  users.push(userWithId);
  res.send(`User with the name ${newUser.name} added successfully!`);
});
router.get('/:id', (req, res) => {
    const { id } = req.params;
    const foundUser = users.find((user) => user.id === id);

    res.send(foundUser);
})

export default router;
