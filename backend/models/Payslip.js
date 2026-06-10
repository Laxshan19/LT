const mongoose=
require(
"mongoose"
);

const schema=
new mongoose.Schema({

employee:String,

period:String,

basic:Number,

net:Number

});

module.exports=
mongoose.model(
"Payslip",
schema
);