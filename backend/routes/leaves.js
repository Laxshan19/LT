const router=
require("express").Router();

const Leave=
require("../models/Leave");

router.get(
"/",
async(
req,
res
)=>{

const data=
await Leave.find();

res.json(
data
);

}
);

router.put(
"/:id",

async(
req,
res
)=>{

await Leave.findByIdAndUpdate(

req.params.id,

req.body

);

res.json({
ok:true
});

}
);

module.exports=
router;