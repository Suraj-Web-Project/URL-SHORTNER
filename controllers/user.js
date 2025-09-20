const User = require("../models/user.js");
const Url = require("../models/url.js"); // import Url model

async function handleUserSignup(req, res) {
  try {
    const { name, email, password } = req.body;

    // Save new user
    await User.create({ name, email, password });

    // ✅ Fetch all URLs so 'urls' is always defined
    const urls = await Url.find();

    // ✅ Render home with urls + no shortUrl initially
    return res.render("home", { urls, shortUrl: null });
  } catch (err) {
    console.error(err);
    // Even if error occurs, pass safe defaults
    return res.render("home", { urls: [], shortUrl: null });
  }
}

module.exports = { handleUserSignup };
