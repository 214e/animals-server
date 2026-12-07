import express from "express";
import { ANIMALS } from "./animals.js";

const app = express();
const PORT = 4000;

app.get("/", (req, res) => {
  return res.send(`
    <ul>
        <a href="/">Home</a>
        <a href="/animals">Animals</a>
        <a href="/count">Count</a>
        <a href="/random">Random</a>
        <a href="/names">Names</a>
        <a href="/young">Young</a>
        <a href="/stats">Stats</a>
    </ul>
    `);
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

app.get("/young", (req, res) => {
  const young = ANIMALS.filter((animal) => {
    return animal.age <= 2;
  });
  res.json(young);
});

app.get("/stats", (req, res) => {
  const dog = ANIMALS.filter((animal) => {
    return animal.type === "dog";
  });
  const cat = ANIMALS.filter((animal) => {
    return animal.type === "cat";
  });
  const bird = ANIMALS.filter((animal) => {
    return animal.type === "bird";
  });
  const rabbit = ANIMALS.filter((animal) => {
    return animal.type === "rabbit";
  });

  res.json({
    total: ANIMALS.length,
    dog: dog.length,
    cat: cat.length,
    rabbit: rabbit.length,
    bird: bird.length,
  });
});

app.listen(PORT, (error) => {
  if (error) throw error;
  console.log(`🐾 Server: http://localhost:${PORT}`);
});
