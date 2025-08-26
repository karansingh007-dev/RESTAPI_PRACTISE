import express from "express";
import bodyParser from "body-parser";
import userRoutes from "./routes/user.js";

const app = express();
const PORT = 5000;

// Middleware
app.use(bodyParser.json());

// Routes
app.use("/users", userRoutes);

// Root route
app.get("/", (req, res) => {
  res.send("Welcome to the User API");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
