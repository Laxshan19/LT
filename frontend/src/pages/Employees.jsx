import {
useState,
useEffect
}
from "react";

import axios
from "axios";

import EmployeeCard
from
"../components/EmployeeCard";

import AddEmployeeModal
from
"../components/AddEmployeeModal";

import
"./../styles/employees.css";

function Employees(){

const[
employees,
setEmployees
]=useState([]);

const[
search,
setSearch
]=useState("");

const[
department,
setDepartment
]=useState("All");

const[
open,
setOpen
]=useState(false);



const load=
async()=>{

const res=
await axios.get(

"http://localhost:5000/employees",

{
params:{
search,
department
}
}

);

setEmployees(
res.data
);

};

useEffect(()=>{

load();

},
[
search,
department
]);



return(

<div
className=
"employees-page"
>

<div
className=
"top"
>

<div>

<h1>
Employees
</h1>

<p>
Manage your team
</p>

</div>

<button
className=
"add-btn"

onClick={
()=>setOpen(true)
}
>

+ Add Employee

</button>

</div>



<div
className=
"filters"
>

<input

placeholder=
"Search employees"

value=
{search}

onChange={
e=>

setSearch(
e.target.value
)

}

/>

<select

value={
department
}

onChange={
e=>

setDepartment(
e.target.value
)

}

>

<option>
All
</option>

<option>
Engineering
</option>

<option>
Sales
</option>

<option>
Marketing
</option>

</select>

</div>



<div
className=
"employee-grid"
>

{

employees.map(
emp=>(

<EmployeeCard

key={
emp._id
}

employee={
emp
}

/>

)

)

}

</div>



<AddEmployeeModal

open={open}

close={()=>

setOpen(
false
)

}

reload={load}

/>

</div>

);

}

export default Employees;