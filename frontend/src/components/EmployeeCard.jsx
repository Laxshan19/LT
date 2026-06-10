function EmployeeCard({

employee

}){

const initials=

employee.name

.split(" ")

.map(
n=>
n[0]
)

.join("");

return(

<div
className=
"employee-card"
>

<div
className=
"tag"
>

{
employee.department
}

</div>

<div
className=
"avatar"
>

{
initials
}

</div>

<div
className=
"info"
>

<h3>

{
employee.name
}

</h3>

<p>

{
employee.position
}

</p>

</div>

</div>

);

}

export default EmployeeCard;