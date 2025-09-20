const express = require("express");
const URL = require("../models/url"); // <-- import model
const router = express.Router();

router.get("/", async (req, res) => {
  const allUrls = await URL.find({});
  res.render("home", { shortUrl: null, urls: allUrls });     // ✅ always send urls
});

router.get('/signup', (req, res) => {
  return res.render('signup');
})



module.exports = router;
