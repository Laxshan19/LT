const router=
require("express").Router();

const User=
require("../models/User");


// GET PROFILE

router.get(
"/:id",

async(req,res)=>{

const user=
await User.findById(
req.params.id
);

res.json(user);

}
);


// UPDATE PROFILE

router.put(
"/:id",

async(req,res)=>{

await User.findByIdAndUpdate(

req.params.id,

req.body

);

res.json({
ok:true
});

}
);


// CHANGE PASSWORD

router.put(
"/password/:id",

async(
req,
res
)=>{

const{
currentPassword,
newPassword
}=req.body;

const user=
await User.findById(
req.params.id
);

if(
user.password
!==currentPassword
){

return res
.status(400)
.json({
message:
"Wrong password"
});

}

user.password=
newPassword;

await user.save();

res.json({
ok:true
});

}
);

module.exports=
router;