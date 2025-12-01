const express = require("express");
const { userAuth } = require("../middlewares/auth");

const requestRouter = express.Router();

requestRouter.post("/ConnectionRequest", userAuth, async (req, res) => {
  const { user } = req;
  console.log("Connection request from user:", user);
  res.send("Connection request sent" + user.firstName);
});

module.exports = requestRouter;
