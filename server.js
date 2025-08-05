const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

app.post("/contact", (req, res) => {
  console.log("Form submitted:", req.body);
  res.json({ message: "Thank you for your message!" });
});

app.listen(3001, () => {
  console.log("Server running on http://localhost:3001");
});
