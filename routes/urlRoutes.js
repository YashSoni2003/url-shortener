const express = require("express");
const router = express.Router();
const controller = require("../controllers/urlController");

// Correct usage: each route points to a specific handler function
router.post("/shorten", controller.shortenUrl);
router.post("/shorten/batch", controller.shortenBatch);
router.get("/:shortCode", controller.redirectUrl);
router.delete("/:shortCode", controller.deleteUrl);
router.put("/:shortCode", controller.editShortCode);
router.get("/user/:userId", controller.getUserUrls);
router.get("/original/:shortCode", controller.getOriginalUrl);
router.get("/last-ten", controller.getLastTenUrls);

// Attach router to app
module.exports = (app) => {
  app.use("/", router);
};
