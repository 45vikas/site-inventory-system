const express = require("express");
const app = express();
const PORT = 5000;

app.use(express.json());
app.use(express.static("public"));

let inventory = [];

// Get all items
app.get("/api/items", (req, res) => {
  res.json(inventory);
});

// Add new item
app.post("/api/items", (req, res) => {
  const { name, quantity, location } = req.body;

  if (!name || !quantity) {
    return res.status(400).json({ message: "Invalid data" });
  }

  const item = {
    id: Date.now(),
    name,
    quantity,
    location,
    status: quantity > 0 ? "Available" : "Out of Stock"
  };

  inventory.push(item);
  res.json(item);
});

// Update item quantity
app.put("/api/items/:id", (req, res) => {
  const { quantity } = req.body;
  inventory = inventory.map(item =>
    item.id == req.params.id
      ? { ...item, quantity, status: quantity > 0 ? "Available" : "Out of Stock" }
      : item
  );
  res.json({ message: "Item updated" });
});

app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);
