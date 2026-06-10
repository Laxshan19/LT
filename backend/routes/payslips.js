const router = require("express").Router();

const Payslip = require("../models/Payslip");


// CREATE PAYSLIP
router.post("/", async (req, res) => {
  try {

    const data = new Payslip(req.body);

    await data.save();

    res.status(201).json({
      success: true,
      message: "Payslip generated successfully",
      data
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
});


// GET ALL PAYSLIPS
router.get("/", async (req, res) => {
  try {

    const data = await Payslip.find();

    res.status(200).json(data);

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
});


module.exports = router;