const User = require("../models/user");
const jwt = require("jsonwebtoken");

const userAuth = async (req, res, next) => {
  try {
    const cookies = req.cookies;
    const { cookie } = cookies;
    if (!cookie) {
      throw new Error("No authentication token found");
    }
    const decodedmessage = await jwt.verify(cookie, "DevTinderSecretKey");
    const { _id } = decodedmessage;
    const user = await User.findOne({ _id: _id });
    req.user = user;
    //console.log(user);
    if (!user) {
      throw new Error("User not found");
    }
    next();
  } catch (err) {
    return res
      .status(401)
      .send("Authentication failed: " + (err.message || ""));
  }
};

module.exports = { userAuth };
