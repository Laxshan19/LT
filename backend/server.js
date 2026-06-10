const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(
"/dashboard",
require("./routes/dashboard")
);
app.use(
"/employees",
require(
"./routes/employees")
);
app.use(
"/leaves",
require(
"./routes/leaves"
)
);
app.use(
"/payslips",
require(
"./routes/payslips"
)
);
app.use(
"/settings",
require(
"./routes/settings"
)
);
app.use(
"/auth",
require(
"./routes/auth"
)
);

mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("Mongo Connected"));

app.listen(5000,()=>{
console.log("Server running");
});