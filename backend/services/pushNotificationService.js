const webpush = require("../config/webPush");
const PushNotification = require("../models/pushNotificationModel");

const sendPushAlert = async ({ title, body, url }) => {
  const subs = await PushNotification.find();

  const payload = JSON.stringify({
    title,
    body,
    url,
  });

  for (const sub of subs) {
    try {
      await webpush.sendNotification(sub.subscription, payload);
    } catch (err) {
      console.error("Push failed", err.message);
    }
  }
};

module.exports = { sendPushAlert };
