import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

let tareas = [
  { id: 1, title: "Estudiar", description: "Repasar Express y React", completed: false }
];

app.get("/tarea", (req, res) => {
  res.json({ data: tareas });
});

app.post("/add-tarea", (req, res) => {
  const { title, description, completed } = req.body;
  const nueva = { id: Date.now(), title, description, completed };
  tareas.push(nueva);
  res.status(201).json(nueva);
});

app.put("/tarea/:id", (req, res) => {
  const { id } = req.params;
  const { completed } = req.body;
  const index = tareas.findIndex(t => t.id == id);
  if (index !== -1) {
    tareas[index].completed = completed;
    res.json(tareas[index]);
  } else {
    res.status(404).send();
  }
});

app.delete("/tarea/:id", (req, res) => {
  tareas = tareas.filter(t => t.id != req.params.id);
  res.status(204).send();
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Puerto: ${PORT}`));