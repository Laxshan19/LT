import {
useEffect,
useState
}
from "react";

import axios
from "axios";

import LeaveTable
from "../components/LeaveTable";

import "./../styles/leave.css";

function Leave(){

const[
leaves,
setLeaves
]=useState([]);

const load=
async()=>{

try{

const res=
await axios.get(
"http://localhost:5000/leaves"
);

setLeaves(
res.data
);

}

catch{

setLeaves([]);

}

};

useEffect(()=>{

load();

},[]);

return(

<div className="leave-page">

<h1>
Leave Management
</h1>

<p>
Manage leave applications
</p>

<LeaveTable
data={leaves}
reload={load}
/>

</div>

);

}

export default Leave;