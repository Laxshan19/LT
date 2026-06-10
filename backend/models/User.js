const mongoose=require("mongoose");

const schema=
new mongoose.Schema({

name:String,

email:String,

position:String,

bio:String,

password:String

});

module.exports=
mongoose.model(
"User",
schema
);