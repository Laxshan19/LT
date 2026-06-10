function PayslipTable({

data

}){

return(

<div className="pay-box">

<div className="pay-head">

<div>EMPLOYEE</div>

<div>PERIOD</div>

<div>BASIC SALARY</div>

<div>NET SALARY</div>

<div>ACTIONS</div>

</div>

{

data.map(
item=>(

<div
key={item._id}
className="pay-row"
>

<div>
{item.employee}
</div>

<div>
{item.period}
</div>

<div>
${item.basic}
</div>

<div>
${item.net}
</div>

<div>

<button
className="download"
>

↓ Download

</button>

</div>

</div>

))

}

</div>

);

}

export default PayslipTable;