import { useState } from "react";
import axios from "axios";

function AddEmployeeModal({
  open,
  close,
  reload
}) {

  const [form, setForm] = useState({
    name: "",
    department: "",
    position: ""
  });

  if (!open) return null;

  const handleChange = (e) => {

    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));

  };

  const submit = async () => {

    try {

      // Validation

      if (
        !form.name ||
        !form.department ||
        !form.position
      ) {

        alert("Please fill all fields");

        return;

      }

      const response =
        await axios.post(
          "http://localhost:5000/employees/add",
          form
        );

      console.log(response.data);

      alert("Employee added successfully");

      setForm({
        name: "",
        department: "",
        position: ""
      });

      await reload();

      close();

    }

    catch (error) {

      console.error(error);

      alert(
        "Unable to save employee"
      );

    }

  };

  return (

    <div className="modal">

      <div className="box">

        <h2>Add Employee</h2>

        <input
          name="name"
          value={form.name}
          placeholder="Employee Name"
          onChange={handleChange}
        />

        <input
          name="department"
          value={form.department}
          placeholder="Department"
          onChange={handleChange}
        />

        <input
          name="position"
          value={form.position}
          placeholder="Position"
          onChange={handleChange}
        />

        <div className="actions">

          <button
            onClick={close}
          >
            Cancel
          </button>

          <button
            onClick={submit}
          >
            Save
          </button>

        </div>

      </div>

    </div>

  );

}

export default AddEmployeeModal;