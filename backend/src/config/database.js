const mongoose = require("mongoose");

async function connectDB(){
    const uri = "mongodb://127.0.0.1://27017/NextBridge";

    await mongoose.connect(uri)
    .then((res) => console.log("DataBase Connected"))
    .catch((err) => console.log(err.message));
}

module.exports = connectDB;