const express = require("express");
const app = express();
const { connect } = require("./config/database");
const User = require("./models/user");
const { validateSignupData } = require("./utils/validation");
const bcrypt = require("bcrypt");
const cookieParser = require("cookie-parser");
const jwt = require("jsonwebtoken");
const { userAuth } = require("./middlewares/auth");

app.use(express.json());
app.use(cookieParser());

app.post("/signup", async (req, res) => {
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
app.post("/login", async (req, res) => {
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

app.get("/profile", userAuth, async (req, res) => {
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

//get user by email
app.get("/user", async (req, res) => {
  const email = req.body.email;
  try {
    const user = await User.find({ emailId: email });
    res.send(user);
  } catch (err) {
    return res.status(500).send("Error fetching user");
  }
});

//delete user by id
app.delete("/user", async (req, res) => {
  const userid = req.body.userid;
  try {
    await User.findByIdAndDelete({ _id: userid });
    res.send("User deleted successfully");
  } catch (err) {
    return res.status(500).send("Error deleting user");
  }
});

//update the user
app.patch("/user/:userid", async (req, res) => {
  try {
    const userid = req.params.userid;
    const data = req.body;
    const ALLOWED_UPDATES = [
      "firstName",
      "lastName",
      "age",
      "photoUrl",
      "about",
      "skills",
      "gender",
    ];
    const isupdateallowed = Object.keys(data).every((update) =>
      ALLOWED_UPDATES.includes(update)
    );
    if (!isupdateallowed) {
      throw new Error("Update not allowed");
    }
    if (data.skills.length > 10) {
      throw new Error("Skills cannot be more than 10");
    }
    console.log(data);
    const user = await User.findByIdAndUpdate({ _id: userid }, data, {
      returnDocument: "before",
      runValidators: true,
    });
    console.log(user);
    res.send("User updated successfully");
  } catch (err) {
    return res.status(500).send("Error updating user", err.message);
  }
});

app.get("/feed", async (req, res) => {
  try {
    const users = await User.find();
    res.send(users);
  } catch (err) {
    return res.status(500).send("Error fetching users");
  }
});

app.post("/ConnectionRequest", userAuth, async (req, res) => {
  const { user } = req;
  console.log("Connection request from user:", user);
  res.send("Connection request sent" + user.firstName);
});

connect()
  .then(() => {
    console.log("Database connected successfully");
  })
  .catch(() => {
    console.log("Database connection failed");
  });

app.listen(3000, () => {
  console.log("Server is running on port 3000!");
});
