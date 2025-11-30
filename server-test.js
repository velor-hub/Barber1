import express from "express";

const app = express();
const PORT = 5000;

// Route racine
app.get("/", (req, res) => {
  res.send("✅ API is running!");
});

app.listen(PORT, () => console.log(`🚀 Server started on port ${PORT}`));
