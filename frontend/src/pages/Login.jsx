import {
useState
}
from "react";

import axios from "axios";

import {
useNavigate
}
from "react-router-dom";

import "../styles/login.css";

function Login(){

const navigate=
useNavigate();

const[
email,
setEmail
]=useState("");

const[
password,
setPassword
]=useState("");

const[
error,
setError
]=useState("");



const login = async () => {

try{

const res =
await axios.post(

"http://localhost:5000/auth/login",

{
email,
password
}

);

// save user

localStorage.setItem(
"user",
JSON.stringify(
res.data
)
);

// redirect dashboard

window.location.href="/";

}
catch(error){

setError(

error.response?.data?.message ||

"Login failed"

);

}

};


return(

<div className="login">

<div className="box">

<h1>

Employee MS

</h1>

<p>

Login to continue

</p>


<input

type="email"

placeholder="Email"

value={email}

onChange={
e=>

setEmail(
e.target.value
)

}

/>


<input

type="password"

placeholder="Password"

value={password}

onChange={
e=>

setPassword(
e.target.value
)

}

/>


{

error &&

<p className="error">

{error}

</p>

}


<button

onClick={login}

>

Login

</button>

</div>

</div>

);

}

export default Login;