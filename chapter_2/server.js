const express = require("express");
const app = express();
const PORT = "8888";

const emps = [
  { name: "ian", age: "45" },
  { name: "ian", age: "45" },
];
//HTTP VERBS
// Middleware
app.use(express.json());
//Website endpoints
app.get("/", (req, res) => {
  console.log("You hit an endpoint!");
  res.send(`
    <body>
        <h1>Hello NodeJS</h1>
        <p>${JSON.stringify(emps)}</p>
    </body>

    `);
});

app.get("/dashboard", (req, res) => {
  res.send("hello");
});

//API Endpoints
app.get("/api/data", (req, res) => {
  res.statusCode = 201;
  res.send(emps);
});

app.listen(PORT, () => {
  console.log(`Server has started on ${PORT}`);
});

///CRUD
/// Create - POST
/// Read - GET
/// Update - PUT
/// Delete - DELETE

app.post("/api/data", (req, res) => {
  const newEntry = req.body;
  emps.push({
    name: newEntry.name,
    age: newEntry.age,
  });
  res.sendStatus(201);
});

app.delete("/api/endpoint", (req, res) => {
  emps.pop();
  res.sendStatus(203);
});
