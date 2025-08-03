const crypto = require("crypto");
const { urls } = require("../models/store");

exports.generateShortUrl = ({ url, userId, expiryDate }) => {
  for (let key in urls) {
    if (urls[key].originalUrl === url && urls[key].userId === userId) {
      return { existing: true, shortUrl: key };
    }
  }

  const code = crypto.randomBytes(3).toString("hex");
  urls[code] = {
    originalUrl: url,
    shortCode: code,
    expiryDate: expiryDate ? new Date(expiryDate) : null,
    userId,
    createdAt: new Date(),
  };

  return { existing: false, shortUrl: code };
};
