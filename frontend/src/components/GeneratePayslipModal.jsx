import { useState } from "react";
import axios from "axios";

function GeneratePayslipModal({

open,
close,
reload

}){

const[
form,
setForm
]=useState({

employee:"",
month:1,
year:2026,
basic:5000,
allowances:0,
deductions:0

});

if(!open)
return null;


const generate=
async()=>{

const net=

Number(form.basic)+
Number(form.allowances)-
Number(form.deductions);

await axios.post(

"http://localhost:5000/payslips",

{

employee:
form.employee,

period:
`${form.month}/${form.year}`,

basic:
form.basic,

net

}

);

reload();

close();

};


return(

<div className="modal">

<div className="pay-modal">

<div className="modal-top">

<h2>

Generate Monthly Payslip

</h2>

<button
onClick={close}
>

✕

</button>

</div>



<label>
Employee
</label>

<select

onChange={
e=>

setForm({

...form,

employee:
e.target.value

})

}

>

<option>
Select Employee
</option>

<option>
James Thomas
</option>

<option>
David Musk
</option>

<option>
John Doe
</option>

</select>



<div className="row2">

<div>

<label>
Month
</label>

<select

onChange={
e=>

setForm({

...form,

month:
e.target.value

})

}

>

{

[
1,2,3,4,
5,6,7,8,
9,10,11,12

]

.map(
m=>

<option
key={m}
>

{m}

</option>

)

}

</select>

</div>



<div>

<label>
Year
</label>

<input

value={
form.year
}

onChange={
e=>

setForm({

...form,

year:
e.target.value

})

}

/>

</div>

</div>



<label>

Basic Salary

</label>

<input

value={
form.basic
}

onChange={
e=>

setForm({

...form,

basic:
e.target.value

})

}

/>



<div className="row2">

<div>

<label>

Allowances

</label>

<input

value={
form.allowances
}

onChange={
e=>

setForm({

...form,

allowances:
e.target.value

})

}

/>

</div>



<div>

<label>

Deductions

</label>

<input

value={
form.deductions
}

onChange={
e=>

setForm({

...form,

deductions:
e.target.value

})

}

/>

</div>

</div>



<div className="actions">

<button
className="cancel"

onClick={close}

>

Cancel

</button>


<button
className="generate"

onClick={generate}

>

Generate

</button>

</div>

</div>

</div>

);

}

export default GeneratePayslipModal;