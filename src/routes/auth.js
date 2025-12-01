const express = require("express");
const { validateSignupData } = require("../utils/validation");
const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const authRouter = express.Router();

//signup
authRouter.post("/signup", async (req, res) => {
  validateSignupData(req);
  //console.log(req.body);
  // const newuser = {
  //   firstName: "sai",
  //   lastName: "harshi",
  //   emailId: "vsharshi233@gmail.com",
  //   password: "harshi233",
  //   age: 18,
  //   gender: "female",
  // };
  //const newuser = req.body;
  const { firstName, lastName, emailId, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);
  const newuser = {
    firstName,
    lastName,
    emailId,
    password: hashedPassword,
  };
  const user = new User(newuser);
  try {
    await user.save();
  } catch (err) {
    console.error("Signup error:", err);
    if (err && err.code === 11000) {
      return res.status(409).send("User with this email already exists");
    }
    return res
      .status(500)
      .send("Error signing up user: " + (err.message || ""));
  }

  res.send("User signed up successfully");
});

//login
authRouter.post("/login", async (req, res) => {
  const { emailId, password } = req.body;

  try {
    const user = await User.findOne({ emailId: emailId });
    if (!user) {
      throw new Error("User not found");
    }
    // const ispasswordcorrect = await bcrypt.compare(password, user.password);
    const ispasswordcorrect = await user.validatePassword(password);
    if (ispasswordcorrect) {
      // const token = await jwt.sign({ _id: user._id }, "DevTinderSecretKey", {
      //   expiresIn: "1h",
      // });
      //offloaded to user schema method
      const token = await user.getJWT();
      console.log(token);

      res.cookie("cookie", token);
      res.send("User logged in successfully");
    } else {
      throw new Error("Incorrect password");
    }
  } catch (err) {
    return res
      .status(500)
      .send("Error logging in user: " + (err.message || ""));
  }
});

//logout
authRouter.post("/logout", (req, res) => {
  res.cookie("cookie", null);
  res.send("User logged out successfully");
});

module.exports = authRouter;
