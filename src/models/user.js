const mongoose = require("mongoose");
const validator = require("validator");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      minlength: 2,
      maxlength: 30,
    },
    lastName: {
      type: String,
    },
    emailId: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      validate: (value) => {
        if (validator.isEmail(value)) {
          return true;
        } else {
          throw new Error("Invalid Email ID");
        }
      },
    },
    password: {
      type: String,
      required: true,
    },
    age: {
      type: Number,
      min: 18,
    },
    gender: {
      type: String,
      validate: (value) => {
        if (["male", "female", "other"].includes(value)) {
          return true;
        } else {
          throw new Error("Gender must be male,female or other");
        }
      },
    },
    photoUrl: {
      type: String,
      default:
        "https://www.pngall.com/wp-content/uploads/5/Profile-PNG-High-Quality-Image.png",
      validate: (value) => {
        if (validator.isURL(value)) {
          return true;
        } else {
          throw new Error("Invalid URL for photo");
        }
      },
    },
    about: {
      type: String,
      default: "this is default about me section",
    },
    skills: {
      type: [String],
    },
  },
  {
    timestamps: true,
  }
);
userSchema.methods.getJWT = function () {
  const token = jwt.sign({ _id: this._id }, "DevTinderSecretKey", {
    expiresIn: "1h",
  });
  return token;
};
userSchema.methods.validatePassword = async function (passwordinputbyuser) {
  return await bcrypt.compare(passwordinputbyuser, this.password);
};
const userModel = mongoose.model("User", userSchema);

module.exports = userModel;

//validators works only when adding new user not while updating existing user
//for that we have to specifically set runValidators to true in options while updating
