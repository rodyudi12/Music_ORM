const express = require("express");
const { db, Track } = require("./database/setup"); // import your models

const app = express();
app.use(express.json());

// GET all tracks
app.get("/api/tracks", async (req, res) => {
  try {
    const tracks = await Track.findAll();
    res.json(tracks);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch tracks" });
  }
});

// GET track by ID
app.get("/api/tracks/:id", async (req, res) => {
  try {
    const track = await Track.findByPk(req.params.id);
    if (!track) return res.status(404).json({ error: "Track not found" });
    res.json(track);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch track" });
  }
});

// Add new track
app.post("/api/tracks", async (req, res) => {
  try {
    const newTrack = await Track.create(req.body);
    res.status(201).json(newTrack);
  } catch (error) {
    console.error(error);
    res.status(400).json({ error: "Failed to create track" });
  }
});

// Update track
app.put("/api/tracks/:id", async (req, res) => {
  try {
    const [updated] = await Track.update(req.body, { where: { trackId: req.params.id } });
    if (!updated) return res.status(404).json({ error: "Track not found" });
    const updatedTrack = await Track.findByPk(req.params.id);
    res.json(updatedTrack);
  } catch (error) {
    console.error(error);
    res.status(400).json({ error: "Failed to update track" });
  }
});

// DELETE track
app.delete("/api/tracks/:id", async (req, res) => {
  try {
    const deleted = await Track.destroy({ where: { trackId: req.params.id } });
    if (!deleted) return res.status(404).json({ error: "Track not found" });
    res.json({ message: "Track deleted" });
  } catch (error) {
    console.error(error);
    res.status(400).json({ error: "Failed to delete track" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, async () => {
  try {
    await db.authenticate(); // keep connection open
    console.log(`Server running on port ${PORT}`);
  } catch (error) {
    console.error("Unable to connect to database:", error);
  }
});
