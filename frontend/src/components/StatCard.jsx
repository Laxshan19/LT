function StatCard({

title,
value,
icon

}){

return(

<div className="card">

<div>

<h3>
{title}
</h3>

<h1>
{value}
</h1>

</div>

<div className="card-icon">

{icon}

</div>

</div>

);

}

export default StatCard;