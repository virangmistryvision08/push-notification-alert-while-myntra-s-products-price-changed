const webpush = require("web-push");

webpush.setVapidDetails(
    // "mailto:pricetracker.alerts@gmail.com",
      "mailto:virangmistry.vision@gmail.com",
  process.env.VAPID_PUBLIC_KEY,
  process.env.VAPID_PRIVATE_KEY
);

module.exports = webpush;
