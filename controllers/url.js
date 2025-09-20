const { nanoid } = require("nanoid");
const URL = require("../models/url");

async function handleGenerateNewShortURL(req, res) {
  const body = req.body;
  if (!body.url) return res.status(400).json({ error: "url is required" });

  // Ensure URL has http/https
  let redirectURL = body.url;
  if (!/^https?:\/\//i.test(redirectURL)) {
    redirectURL = "http://" + redirectURL;
  }

  const shortID = nanoid(8);

  await URL.create({
    shortId: shortID,
    redirectURL,
    visitHistory: [],
  });

  // ✅ Get all URLs to display in the table
  const allUrls = await URL.find({});

  // Pass full short URL and list of URLs to EJS
  return res.render("home", {
    shortUrl: `http://localhost:8001/${shortID}`,
    urls: allUrls,
  });
}

// Analytics handler
async function handleGetAnalytics(req, res) {
  const shortId = req.params.shortId;
  const result = await URL.findOne({ shortId });
  if (!result) return res.status(404).json({ error: "Not found" });

  return res.json({
    totalClicks: result.visitHistory.length,
    analytics: result.visitHistory,
  });
}

module.exports = {
  handleGenerateNewShortURL,
  handleGetAnalytics,
};
