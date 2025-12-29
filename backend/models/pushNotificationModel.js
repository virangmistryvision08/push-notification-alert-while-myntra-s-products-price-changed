const mongoose = require("mongoose");

const pushNotificationSchema = new mongoose.Schema({
  subscription: Object,
});

const PushNotification = mongoose.model(
  "PushNotification",
  pushNotificationSchema
);
module.exports = PushNotification;
