const express = require("express");

const app = express();
const PORT = 5400;

app.use(express.json());


// Temporary application data
let announcements = [
  {
    id: 1,
    title: "Registration Deadline",
    message: "Course registration closes on Friday.",
    category: "Academic",
  },
  {
    id: 2,
    title: "Power Interruption",
    message: "There will be a temporary power interruption tomorrow.",
    category: "Notice",
  },
];

let lostItems = [];
let events = [
  {
    id: 1,
    name: "Tech Innovation Meetup",
    date: "2026-12-30",
    venue: "Main Auditorium",
  },
];

let messages = [];

let nextAnnouncementId = 3;
let nextLostItemId = 1;
let nextEventId = 2;
let nextMessageId = 1;

// =====================================
// GENERAL ROUTES
// =====================================

// Home
app.get("/home", (req, res) => {
  res.send("Welcome to Campus Pulse! Stay informed, stay connected.");
});

// About
app.get("/about", (req, res) => {
  res.send(
    "Campus Pulse is a community platform that keeps students connected.",
  );
});

// Contact
app.get("/contact-us", (req, res) => {
  res.send(
    "Got something to say? Reach the Campus Pulse team at hello@campuspulse.com",
  );
});

// Application overview
app.get("/api", (req, res) => {
  res.json({
    name: "Campus Pulse API",
    description: "A simple campus community API",
    availableFeature: [
      "Announcements",
    ],
  });
});

// =====================================
// ANNOUNCEMENT ROUTES
// =====================================

// Get all announcements
app.get("/api/announcements", (req, res) => {
  res.status(200).json(announcements);
});

// Create an announcement
app.post("/api/announcements", (req, res) => {
  const { title, message, category } = req.body;

  if (!title || !message || !category) {
    return res.status(400).json({
      message: "Please provide a title, message and category.",
    });
  }

  const newAnnouncement = {
    id: nextAnnouncementId++,
    title,
    message,
    category,
  };

  announcements.push(newAnnouncement);

  res.status(201).json({
    message: "Announcement published successfully!",
    announcement: newAnnouncement,
  });
});

// Update an entire announcement
app.put("/api/announcements/:id", (req, res) => {
  const id = Number(req.params.id);

  const index = announcements.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: "Announcement not found.",
    });
  }

  const { title, message, category } = req.body;

  if (!title || !message || !category) {
    return res.status(400).json({
      message: "All announcement fields are required for PUT.",
    });
  }

  announcements[index] = {
    id,
    title,
    message,
    category,
  };

  res.status(200).json({
    message: "Announcement updated.",
    announcement: announcements[index],
  });
});

// Edit selected announcement details
app.patch("/api/announcements/:id", (req, res) => {
  const id = Number(req.params.id);

  const announcement = announcements.find((item) => item.id === id);

  if (!announcement) {
    return res.status(404).json({
      message: "Announcement not found.",
    });
  }

  const { title, message, category } = req.body;

  if (title !== undefined) announcement.title = title;
  if (message !== undefined) announcement.message = message;
  if (category !== undefined) announcement.category = category;

  res.status(200).json({
    message: "Announcement edited successfully.",
    announcement,
  });
});

// Delete an announcement
app.delete("/api/announcements/:id", (req, res) => {
  const id = Number(req.params.id);

  const index = announcements.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: "Announcement not found.",
    });
  }

  announcements.splice(index, 1);

  res.status(200).json({
    message: "Announcement removed successfully.",
  });
});


// =====================================
// HANDLE UNKNOWN ROUTES
// =====================================

app.use((req, res) => {
  res.status(404).json({
    message: "Oops! This endpoint does not exist on Campus Pulse.",
  });
});

// START SERVER
app.listen(PORT, () => {
  console.log(`Campus Pulse is running at http://localhost:${PORT}`);
});


