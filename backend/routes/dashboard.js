const router=require("express").Router();

const Employee=
require("../models/Employee");

const Attendance=
require("../models/Attendance");

const Leave=
require("../models/Leave");

router.get("/",async(req,res)=>{

const employees=
await Employee.countDocuments();

const departments=
await Employee.distinct(
"department"
);

const attendance=
await Attendance.countDocuments();

const leaves=
await Leave.countDocuments({
status:"Pending"
});

res.json({
employees,
departments:
departments.length,
attendance,
leaves
});

});

module.exports=router;