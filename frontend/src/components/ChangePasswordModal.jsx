import {
useState
}
from "react";

import axios from "axios";

function ChangePasswordModal({

open,
close,
userId

}){

const[
currentPassword,
setCurrent
]=useState("");

const[
newPassword,
setNew
]=useState("");

if(
!open
)
return null;


const save=
async()=>{

try{

await axios.put(

`http://localhost:5000/settings/password/${userId}`,

{

currentPassword,
newPassword

}

);

alert(
"Password Updated"
);

close();

}

catch{

alert(
"Current Password Incorrect"
);

}

};


return(

<div className="modal">

<div className="pwd-box">

<h2>

Change Password

</h2>


<input

type="password"

placeholder=
"Current Password"

onChange={
e=>

setCurrent(
e.target.value
)

}

/>


<input

type="password"

placeholder=
"New Password"

onChange={
e=>

setNew(
e.target.value
)

}

/>


<div>

<button
onClick={close}
>

Cancel

</button>

<button
onClick={save}
>

Save

</button>

</div>

</div>

</div>

);

}

export default ChangePasswordModal;