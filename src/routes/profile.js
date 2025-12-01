const express = require("express");
const { userAuth } = require("../middlewares/auth");
const { ValidateEditProfileData } = require("../utils/validation");
const validator = require("validator");
const bcrypt = require("bcrypt");

const profileRouter = express.Router();

profileRouter.get("/profile/view", userAuth, async (req, res) => {
  try {
    // const cookies = req.cookies;
    // const { cookie } = cookies;
    // if (!cookie) {
    //   throw new Error("No authentication token found");
    // }
    // const decodedmessage = jwt.verify(cookie, "DevTinderSecretKey");
    // // console.log(decodedmessage);
    // const { _id } = decodedmessage;
    // console.log("logged in user is:", _id);
    // const user = await User.find({ _id: _id });
    // console.log(user);
    const { user } = req;
    console.log("Authenticated user:", user);
    res.send("Profile page accessed");
  } catch (err) {
    return res
      .status(500)
      .send("Error accessing profile page: " + (err.message || ""));
  }
});

profileRouter.patch("/profile/edit", userAuth, async (req, res) => {
  try {
    if (!ValidateEditProfileData(req)) {
      throw new Error("Invalid edit request");
    }
    const { user } = req;
    console.log("Editing profile for user:", user);
    Object.keys(req.body).forEach((key) => (user[key] = req.body[key]));
    await user.save();
    res.send("Profile edited successfully");
  } catch (err) {
    return res
      .status(500)
      .send("Error editing profile: " + (err.message || ""));
  }
});

profileRouter.patch("/profile/password", userAuth, async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;
    isoldpasswordcorrect = await req.user.validatePassword(oldPassword);
    if (!isoldpasswordcorrect) {
      throw new Error("Old password is incorrect");
    }
    const isStrongPassword = validator.isStrongPassword(newPassword);
    if (!isStrongPassword) {
      throw new Error("New password is not strong enough");
    }
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    Object.keys(req.user).forEach(
      (key) => (req.user["password"] = hashedPassword)
    );
    await req.user.save();
    res.send("Password changed successfully");
  } catch (err) {
    return res
      .status(500)
      .send("Error changing password: " + (err.message || ""));
  }
});

module.exports = profileRouter;
