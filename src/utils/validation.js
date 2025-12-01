const validator = require("validator");
const validateSignupData = (req) => {
  const { firstName, lastName, emailId, password } = req.body;
  if (!firstName || !emailId || !password) {
    throw new Error("First name, Email ID and Password are required");
  } else if (!validator.isEmail(emailId)) {
    throw new Error("Invalid Email ID");
  } else if (!validator.isStrongPassword(password)) {
    throw new Error("Password is not strong enough");
  }
};

const ValidateEditProfileData = (req) => {
  const ALLOWED_UPDATES = [
    "firstName",
    "lastName",
    "emailId",
    "photoUrl",
    "about",
    "skills",
    "age",
    "gender",
  ];
  const isAllowed = Object.keys(req.body).every((update) =>
    ALLOWED_UPDATES.includes(update)
  );
  return isAllowed;
};

module.exports = { validateSignupData, ValidateEditProfileData };
