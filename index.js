const express = require("express");
const request = require("request-promise");

const app = express();
const PORT = process.env.PORT || 5000;

// const apiKey = "4a47929fb9e1d06bd2f981e1ef3054fa";
// const baseUrl = `https://api.scraperapi.com?api_key=${apiKey}&autoparse=true`;

const genrateScripterUrl = (apiKey) =>
  `https://api.scraperapi.com?api_key=${apiKey}&autoparse=true`;

app.use(express.json());
app.get("/", (req, res) => res.send("Welecome To Amazon Scriper!."));

// get Api Details
app.get("/products/:productId", async (req, res) => {
  const { productId } = req.params;
  const { api_key } = req.query;

  try {
    const response = await request(
      `${genrateScripterUrl(
        api_key
      )}&url=https://www.amazon.com/dp/${productId}`
    );

    res.json(JSON.parse(response));
  } catch (error) {}
});
// get Product Reviews
app.get("/products/:productId/reviews", async (req, res) => {
  const { productId } = req.params;
  const { api_key } = req.query;

  try {
    const response = await request(
      `${genrateScripterUrl(
        api_key
      )}&url=https://www.amazon.com/product-reviews/${productId}`
    );

    res.json(JSON.parse(response));
  } catch (error) {}
});
// get Product Offers
app.get("/products/:productId/reviews", async (req, res) => {
  const { productId } = req.params;
  const { api_key } = req.query;

  try {
    const response = await request(
      `${genrateScripterUrl(
        api_key
      )}&url=https://www.amazon.com/gp/offer-listing/${productId}`
    );

    res.json(JSON.parse(response));
  } catch (error) {}
});
// get search product
app.get("/search/:searchQuery", async (req, res) => {
  const { searchQuery } = req.params;
  const { api_key } = req.query;

  try {
    const response = await request(
      `${genrateScripterUrl(
        api_key
      )}&url=https://www.amazon.com/s?k=${searchQuery}`
    );

    res.json(JSON.parse(response));
  } catch (error) {}
});

app.listen(PORT, () => console.log(`Server is Running On Port: ${PORT}`));
