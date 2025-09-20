const express = require("express");
const path = require("path");
const { connectToMongoDB } = require("./connect");
const URL = require("./models/url");
const app = express();
const PORT = 8001;

const urlRoute = require("./routes/url");
const staticRouter = require("./routes/staticRouter");
const userRoute = require("./routes/user");


connectToMongoDB("mongodb://localhost:27017/short-url").then(() =>
  console.log("Mongodb connect")
);

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

app.use(express.json()); // middleware..
app.use(express.urlencoded({ extended: false })); // middleware.. for supporting form data

// For getting all URLs

app.use("/url", urlRoute);
app.use("/", staticRouter);
app.use("/user", userRoute);

// Function for getting the original URL(get method)
app.get("/:shortId", async (req, res) => {
  try {
    const shortId = req.params.shortId;

    const entry = await URL.findOneAndUpdate(
      { shortId },
      {
        $push: {
          visitHistory: { timestamp: Date.now() },
        },
      }
    );

    if (!entry) {
      return res.status(404).json({ error: "Short URL not found" });
    }

    res.redirect(entry.redirectURL);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

app.listen(PORT, () => console.log(`Server Started at PORT: ${PORT}`));
