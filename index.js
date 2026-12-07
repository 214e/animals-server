import express from "express";
import { ANIMALS } from "./animals.js";

const app = express();
const PORT = 4000;

app.get("/", (req, res) => {
  res.send("test");
});

app.get("/animals", (req, res) => {
  res.json(ANIMALS);
});

app.get("/count", (req, res) => {
  res.json({ count: ANIMALS.length });
});

app.get("/random", (req, res) => {
  res.json(
    ANIMALS.find(
      (animal) => animal.id === Math.floor(Math.random() * ANIMALS.length),
    ),
  );
});

app.get("/names", (req, res) => {
  const names = ANIMALS.map((animal) => {
    return animal.name;
  });
  res.json(names);
});

app.listen(PORT, (error) => {
  if (error) throw error;
  console.log(`🐾 Server: http://localhost:${PORT}`);
});
