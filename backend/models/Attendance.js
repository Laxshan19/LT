const mongoose=require("mongoose");

const schema=new mongoose.Schema({
employeeId:String,
date:Date,
status:String
});

module.exports=
mongoose.model("Attendance",schema);