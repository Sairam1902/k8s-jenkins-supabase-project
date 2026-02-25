const express = require("express");
const cors = require("cors");
const { createClient } = require("@supabase/supabase-js");

const app = express();
app.use(cors());
app.use(express.json());

const supabaseUrl = "https://qlcpmpqcirjaahukheoq.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFsY3BtcHFjaXJqYWFodWtoZW9xIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE2ODQ4ODAsImV4cCI6MjA4NzI2MDg4MH0.2vRmmlyN-uXtEGqVuB-qdP5mH-TLEJn7kq7cWUzpyY0";

const supabase = createClient(supabaseUrl, supabaseKey);

app.post("/add", async (req, res) => {
  const { text } = req.body;

  const { data, error } = await supabase
    .from("messages")
    .insert([{ text }]);

  if (error) return res.status(400).json(error);

  res.json(data);
});

app.get("/all", async (req, res) => {
  const { data, error } = await supabase
    .from("messages")
    .select("*");

  if (error) return res.status(400).json(error);

  res.json(data);
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
