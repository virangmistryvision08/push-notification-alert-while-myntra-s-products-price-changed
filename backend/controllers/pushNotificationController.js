const PushNotification = require("../models/pushNotificationModel");

const saveSubscription = async (req, res) => {
  try {
    await PushNotification.create({ subscription: req.body });
    return res.status(200).json({ status: true });
  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
};

module.exports = { saveSubscription };
