const router=
require("express").Router();

const Employee=
require("../models/Employee");


// GET

router.get(
"/",
async(req,res)=>{

const{
search,
department

}=req.query;

let query={};

if(search){

query.name={
$regex:search,
$options:"i"
};

}

if(
department &&
department!=="All"
){

query.department=
department;

}

const employees=
await Employee.find(query);

res.json(
employees
);

}
);


// ADD

router.post(
"/add",
async(req,res)=>{

const employee=
new Employee(
req.body
);

await employee.save();

res.json({
message:
"Employee Added"
});

}
);

module.exports=
router;