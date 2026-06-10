const mongoose=
require(
"mongoose"
);

const schema=
new mongoose.Schema({

employee:String,

type:String,

start:String,

end:String,

reason:String,

status:{
type:String,
default:
"Pending"
}

});

module.exports=
mongoose.model(
"Leave",
schema
);