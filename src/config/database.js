const mongoose = require("mongoose");

const connect = async () => {
  mongoose.connect(
    "mongodb+srv://vsharshi233:vPwJto2ya7rGnPBq@gofood.nl6vcjl.mongodb.net/DevTinder"
  );
};

module.exports = { connect };
