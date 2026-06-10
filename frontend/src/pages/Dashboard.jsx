import {

MdPeople,
MdApartment,
MdCalendarToday,
MdDescription

}

from "react-icons/md";

import StatCard
from "../components/StatCard";

import "../styles/dashboard.css";

function Dashboard(){

return(

<div className="dashboard">

<h1>
Dashboard
</h1>

<p>

Welcome back,
Admin —
here's your overview

</p>

<div className="cards">

<StatCard
title="Total Employees"
value="5"
icon={<MdPeople/>}
/>

<StatCard
title="Departments"
value="10"
icon={<MdApartment/>}
/>

<StatCard
title="Today's Attendance"
value="0"
icon={<MdCalendarToday/>}
/>

<StatCard
title="Pending Leaves"
value="0"
icon={<MdDescription/>}
/>

</div>

</div>

);

}

export default Dashboard;