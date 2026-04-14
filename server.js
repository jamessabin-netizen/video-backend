import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

app.post("/generate-video", async (req, res) => {
  const { prompt } = req.body;

  console.log("Prompt:", prompt);

  res.json({
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4"
  });
});

app.listen(3000, () => {
  console.log("Server running");
});
