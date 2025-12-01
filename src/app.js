const express = require("express");
const app = express();
const { connect } = require("./config/database");
const User = require("./models/user");
const { validateSignupData } = require("./utils/validation");
const bcrypt = require("bcrypt");
const cookieParser = require("cookie-parser");
const jwt = require("jsonwebtoken");
const { userAuth } = require("./middlewares/auth");

const authRouter = require("./routes/auth");
const profileRouter = require("./routes/profile");
const requestRouter = require("./routes/requests");

app.use(express.json());
app.use(cookieParser());

app.use("/", authRouter);
app.use("/", profileRouter);
app.use("/", requestRouter);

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

// //get user by email
// app.get("/user", async (req, res) => {
//   const email = req.body.email;
//   try {
//     const user = await User.find({ emailId: email });
//     res.send(user);
//   } catch (err) {
//     return res.status(500).send("Error fetching user");
//   }
// });

// //delete user by id
// app.delete("/user", async (req, res) => {
//   const userid = req.body.userid;
//   try {
//     await User.findByIdAndDelete({ _id: userid });
//     res.send("User deleted successfully");
//   } catch (err) {
//     return res.status(500).send("Error deleting user");
//   }
// });

// //update the user
// app.patch("/user/:userid", async (req, res) => {
//   try {
//     const userid = req.params.userid;
//     const data = req.body;
//     const ALLOWED_UPDATES = [
//       "firstName",
//       "lastName",
//       "age",
//       "photoUrl",
//       "about",
//       "skills",
//       "gender",
//     ];
//     const isupdateallowed = Object.keys(data).every((update) =>
//       ALLOWED_UPDATES.includes(update)
//     );
//     if (!isupdateallowed) {
//       throw new Error("Update not allowed");
//     }
//     if (data.skills.length > 10) {
//       throw new Error("Skills cannot be more than 10");
//     }
//     console.log(data);
//     const user = await User.findByIdAndUpdate({ _id: userid }, data, {
//       returnDocument: "before",
//       runValidators: true,
//     });
//     console.log(user);
//     res.send("User updated successfully");
//   } catch (err) {
//     return res.status(500).send("Error updating user", err.message);
//   }
// });

// app.get("/feed", async (req, res) => {
//   try {
//     const users = await User.find();
//     res.send(users);
//   } catch (err) {
//     return res.status(500).send("Error fetching users");
//   }
// });
