const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const restaurants = [
  {
    id: 1,
    name: "Butt Karahi",
    category: "Pakistani",
    area: "Lakshmi Chowk",
  },
  {
    id: 2,
    name: "Haveli Restaurant",
    category: "Fine Dining",
    area: "Walled City",
  },
  {
    id: 3,
    name: "Monal Lahore",
    category: "Rooftop",
    area: "Liberty",
  },
];

const brands = [
  {
    id: 1,
    name: "K&Ns",
    category: "Frozen Foods",
  },
  {
    id: 2,
    name: "Gourmet Foods",
    category: "Bakery",
  },
];

const companies = [
  {
    id: 1,
    name: "Nestle Pakistan",
    category: "Food & Beverage",
  },
  {
    id: 2,
    name: "Mitchell's",
    category: "Processed Foods",
  },
];

app.get("/", (req, res) => {
  res.send("Lahore Food Directory Backend is Running!");
});

app.get("/restaurants", (req, res) => {
  res.json(restaurants);
});

app.get("/brands", (req, res) => {
  res.json(brands);
});

app.get("/companies", (req, res) => {
  res.json(companies);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
