import { useEffect, useState } from "react";

import axios from "axios";

import PayslipTable from "../components/PayslipTable";

import GeneratePayslipModal from "../components/GeneratePayslipModal";

import "../styles/payslip.css";


function Payslips() {

  const [data, setData] = useState([]);

  const [open, setOpen] = useState(false);


  const load = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/payslips"
      );

      setData(res.data);

    } catch (error) {

      console.log(error);

    }

  };


  useEffect(() => {

    load();

  }, []);


  return (

    <div className="payslip-page">

      <div className="header">

        <div>

          <h1>Payslips</h1>

          <p>
            Generate and manage employee payslips
          </p>

        </div>


        <button
          className="generate-btn"
          onClick={() => setOpen(true)}
        >

          + Generate Payslip

        </button>

      </div>


      <PayslipTable data={data} />


      <GeneratePayslipModal
        open={open}
        close={() => setOpen(false)}
        reload={load}
      />

    </div>

  );

}

export default Payslips;