const express = require("express");

const app = express();
const PORT = 5000;

// Middleware
app.use(express.json());

/*
-----------------------------------
HOME ROUTE
-----------------------------------
*/

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Welcome to The Data Hub API",
  });
});

/*
-----------------------------------
BLOG ROUTES
-----------------------------------
*/

// GET all posts
app.get("/posts", (req, res) => {
  res.status(200).json({
    success: true,
    message: "GET all posts route active",
  });
});

// GET single post by ID
app.get("/posts/:id", (req, res) => {
  res.status(200).json({
    success: true,
    message: "GET single post route active",
    postId: req.params.id,
  });
});

// CREATE a new post
app.post("/posts", (req, res) => {
  res.status(201).json({
    success: true,
    message: "POST route active",
  });
});

// UPDATE a post by ID
app.put("/posts/:id", (req, res) => {
  res.status(200).json({
    success: true,
    message: "PUT route active",
    postId: req.params.id,
  });
});

// DELETE a post by ID
app.delete("/posts/:id", (req, res) => {
  res.status(200).json({
    success: true,
    message: "DELETE route active",
    postId: req.params.id,
  });
});

/*
-----------------------------------
404 HANDLER
-----------------------------------
*/

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

/*
-----------------------------------
START SERVER
-----------------------------------
*/

app.listen(PORT, () => {
  console.log(`\nServer running at http://localhost:${PORT}`);

  console.log("\nAvailable Routes:");
  console.log(`GET    http://localhost:${PORT}/`);
  console.log(`GET    http://localhost:${PORT}/posts`);
  console.log(`GET    http://localhost:${PORT}/posts/1`);
  console.log(`POST   http://localhost:${PORT}/posts`);
  console.log(`PUT    http://localhost:${PORT}/posts/1`);
  console.log(`DELETE http://localhost:${PORT}/posts/1`);
});