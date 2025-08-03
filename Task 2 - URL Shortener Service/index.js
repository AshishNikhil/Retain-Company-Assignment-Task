const express = require("express");
const bodyParser = require("body-parser");
const app = express();
const routes = {
  abc123: {
    url: "https://example.com/page-one",
    clicks: 0,
    createdAt: new Date("2024-01-01T10:00:00"),
  },
  xyz789: {
    url: "https://example.com/page-two",
    clicks: 0,
    createdAt: new Date("2024-02-02T12:00:00"),
  },
};

app.use(bodyParser.json());

app.post("/api/shorten", (request, response) => {
  response
    .status(403)
    .json({ error: "Shortening is disabled. Use predefined codes only." });
});

app.get("/:shortCode", (request, response) => {
  const shortCode = request.params.shortCode;
  const record = routes[shortCode];

  if (!record) {
    return response.status(404).send("Short code not found");
  }

  record.clicks += 1;
  response.redirect(record.url);
});

app.get("/api/stats/:shortCode", (request, response) => {
  const shortCode = request.params.shortCode;
  const record = routes[shortCode];

  if (!record) {
    return response.status(404).json({ error: "Short code not found" });
  }

  response.json({
    url: record.url,
    clicks: record.clicks,
    created_at: record.createdAt.toISOString(),
  });
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
