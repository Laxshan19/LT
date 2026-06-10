const router =
require("express").Router();

const User =
require("../models/User");


router.post(
"/login",

async(
req,
res
)=>{

try{

const {
email,
password
}=req.body;


const user =
await User.findOne({
email
});


if(!user){

return res
.status(400)
.json({

message:
"User not found"

});

}


if(
user.password !== password
){

return res
.status(400)
.json({

message:
"Incorrect password"

});

}


res.status(200).json({

_id:user._id,

name:user.name,

email:user.email

});

}
catch(error){

console.log(error);

res.status(500).json({

message:
"Login failed"

});

}

}

);

module.exports =
router;