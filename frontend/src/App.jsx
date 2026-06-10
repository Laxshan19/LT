import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import Leave from "./pages/Leave";
import Payslips from "./pages/Payslips";
import Settings from "./pages/Settings";
import Login from "./pages/Login";

import {
Routes,
Route,
Navigate
}
from "react-router-dom";


function App(){

const user =
JSON.parse(
localStorage.getItem("user")
);


// LOGIN SCREEN ONLY
if(!user){

return(

<Routes>

<Route
path="/login"
element={<Login/>}
/>

<Route
path="*"
element={
<Navigate to="/login"/>
}
/>

</Routes>

);

}


return(

<div className="app">

<Sidebar/>

<Routes>

<Route
path="/"
element={<Dashboard/>}
/>

<Route
path="/employees"
element={<Employees/>}
/>

<Route
path="/leave"
element={<Leave/>}
/>

<Route
path="/payslips"
element={<Payslips/>}
/>

<Route
path="/settings"
element={<Settings/>}
/>

<Route
path="/login"
element={
<Navigate to="/"/>
}
/>

<Route
path="*"
element={
<Navigate to="/"/>
}
/>

</Routes>

</div>

);

}

export default App;