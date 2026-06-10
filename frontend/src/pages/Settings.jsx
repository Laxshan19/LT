import {
useState,
useEffect
}
from "react";

import axios from "axios";

import ChangePasswordModal
from "../components/ChangePasswordModal";

import "../styles/settings.css";

function Settings(){

const id=
"USER_ID";

const[
open,
setOpen
]=useState(false);

const[
form,
setForm
]=useState({

name:"",
email:"",
position:"",
bio:""

});

const load=
async()=>{

const res=
await axios.get(

`http://localhost:5000/settings/${id}`

);

setForm(
res.data
);

};

useEffect(()=>{

load();

},[]);



const save=
async()=>{

await axios.put(

`http://localhost:5000/settings/${id}`,

form

);

alert(
"Saved"
);

};


return(

<div className="settings">

<h1>
Settings
</h1>

<p>
Manage your account and preferences
</p>


<div className="profile">

<h2>
Public Profile
</h2>

<div className="two">

<div>

<label>
Name
</label>

<input

value={
form.name
}

onChange={
e=>

setForm({

...form,

name:
e.target.value

})

}

/>

</div>


<div>

<label>
Email
</label>

<input

value={
form.email
}

onChange={
e=>

setForm({

...form,

email:
e.target.value

})

}

/>

</div>

</div>


<label>
Position
</label>

<input

value={
form.position
}

onChange={
e=>

setForm({

...form,

position:
e.target.value

})

}

/>


<label>
Bio
</label>

<textarea

value={
form.bio
}

onChange={
e=>

setForm({

...form,

bio:
e.target.value

})

}

/>


<div
className="save-row"
>

<button
onClick={save}
>

Save Changes

</button>

</div>

</div>



<div className="password">

<div>

<h2>
Password
</h2>

<p>

Update account password

</p>

</div>

<button

onClick={
()=>setOpen(true)
}

>

Change

</button>

</div>


<ChangePasswordModal

open={open}

close={
()=>setOpen(false)
}

userId={id}

/>

</div>

);

}

export default Settings;