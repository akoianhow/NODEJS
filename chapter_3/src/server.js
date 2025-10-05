import express from "express";
import path, { dirname } from "path";
import { fileURLToPath } from "url";

const app = express();
const PORT = process.env.PORT || 5000;

//Get the file path fromthe URL of the current module.
const __filename = fileURLToPath(import.meta.url);
//Get the directory name from the file path
const __dirname = dirname(__filename);

//Serves the HTML file fromthe /public dir
//Tells express to serve all files from the publicl dir
app.use(express.static(path.join(__dirname, "../public")));

//Endpoint for sering the HTML file from the /public directory
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../public", "index.html"));
});
app.listen(PORT, () => {
  console.log(`Server has started on port ${PORT}`);
});
