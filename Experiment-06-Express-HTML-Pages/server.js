import express from "express";
import { readFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const PORT = 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const publicDir = path.join(__dirname, "public");

// Function to read and send HTML files
async function sendHTML(fileName, res) {
    try {
        const filePath = path.join(publicDir, fileName);
        const content = await readFile(filePath, "utf-8");

        res.status(200).type("html").send(content);
    } catch (error) {
        console.error("Error reading HTML file:", error.message);
        res.status(500).send("Internal Server Error");
    }
}

// Routes for different HTML pages
app.get("/", (req, res) => sendHTML("index.html", res));

app.get("/about", (req, res) => sendHTML("about.html", res));

app.get("/contact", (req, res) => sendHTML("contact.html", res));

// Handle unknown routes
app.use((req, res) => {
    res.status(404).send("Page not found");
});

// Start the server
app.listen(PORT, () => {
    console.log(`Express server running at http://localhost:${PORT}`);
});