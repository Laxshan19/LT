import axios from "axios";

function LeaveTable({

data,
reload

}){

const update=
async(
id,
status
)=>{

await axios.put(

`http://localhost:5000/leaves/${id}`,

{status}

);

reload();

};

return(

<div className="leave-box">

<div className="table-head">

<div>EMPLOYEE</div>

<div>TYPE</div>

<div>DATES</div>

<div>REASON</div>

<div>STATUS</div>

<div>ACTIONS</div>

</div>


{

data.length===0

?

<div className="empty">

No leave applications found

</div>

:

data.map(
leave=>(

<div
key={leave._id}
className="row"
>

<div>
{leave.employee}
</div>

<div>
{leave.type}
</div>

<div>

{leave.start}

—

{leave.end}

</div>

<div>
{leave.reason}
</div>

<div>

<span
className={
`status ${leave.status}`
}
>

{leave.status}

</span>

</div>

<div>

<button
onClick={
()=>

update(
leave._id,
"Approved"
)

}
>

Approve

</button>

<button
onClick={
()=>

update(
leave._id,
"Rejected"
)

}
>

Reject

</button>

</div>

</div>

)

)

}

</div>

);

}

export default LeaveTable;