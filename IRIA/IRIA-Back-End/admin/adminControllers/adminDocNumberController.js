const DoctorNumber = require("../../models/doctorNumberModel");

exports.createDoctorNumber = async (req, res) => {
  const { doctorNumber } = req.body;

  if (!doctorNumber) {
    return res.status(400).json({ message: "Doctor number is required" });
  }

  try {
    const newDoctorNumber = new DoctorNumber({ doctorNumber });
    await newDoctorNumber.save();
    res.status(201).json(newDoctorNumber);
  } catch (err) {
    res.status(500).json({ message: "Error creating doctor number" });
  }
};

exports.createBulkDoctorNumbers = async (req, res) => {
  const { doctorNumbers } = req.body;

  if (!Array.isArray(doctorNumbers) || doctorNumbers.length === 0) {
    return res
      .status(400)
      .json({ message: "Doctor numbers array is required" });
  }

  const uniqueDoctorNumbers = [...new Set(doctorNumbers)];

  try {
    const existingNumbers = await DoctorNumber.find({
      doctorNumber: { $in: uniqueDoctorNumbers },
    }).select("doctorNumber");

    const existingDoctorNumbers = new Set(
      existingNumbers.map((doc) => doc.doctorNumber)
    );

    const newDoctorNumbers = uniqueDoctorNumbers.filter(
      (number) => !existingDoctorNumbers.has(number)
    );

    const doctorNumbersToCreate = newDoctorNumbers.map((number) => ({
      doctorNumber: number,
    }));

    if (doctorNumbersToCreate.length > 0) {
      const insertedDoctorNumbers = await DoctorNumber.insertMany(
        doctorNumbersToCreate,
        { ordered: false }
      );
      res.status(201).json(insertedDoctorNumbers);
    } else {
      res.status(200).json({ message: "No new doctor numbers to insert" });
    }
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error adding doctor numbers", error: err.message });
  }
};

exports.getAllDoctorNumbers = async (req, res) => {
  try {
    const doctorNumbers = await DoctorNumber.find();
    res.status(200).json(doctorNumbers);
  } catch (err) {
    res.status(500).json({ message: "Error fetching doctor numbers" });
  }
};

exports.getDoctorNumberById = async (req, res) => {
  const { id } = req.params;

  try {
    const doctorNumber = await DoctorNumber.findById(id);
    if (!doctorNumber) {
      return res.status(404).json({ message: "Doctor number not found" });
    }
    res.status(200).json(doctorNumber);
  } catch (err) {
    res.status(500).json({ message: "Error fetching doctor number" });
  }
};

exports.updateDoctorNumber = async (req, res) => {
  const { id } = req.params;
  const { doctorNumber } = req.body;

  try {
    const updatedDoctorNumber = await DoctorNumber.findByIdAndUpdate(
      id,
      { doctorNumber },
      { new: true }
    );
    if (!updatedDoctorNumber) {
      return res.status(404).json({ message: "Doctor number not found" });
    }
    res.status(200).json(updatedDoctorNumber);
  } catch (err) {
    res.status(500).json({ message: "Error updating doctor number" });
  }
};

exports.searchDoctorNumber = async (req, res) => {
  const { doctorNumber } = req.query;

  if (!doctorNumber) {
    return res
      .status(400)
      .json({ message: "Doctor number is required to search" });
  }

  try {
    const doctor = await DoctorNumber.findOne({ doctorNumber });

    if (!doctor) {
      return res.status(404).json({ message: "Doctor number not found" });
    }

    res.status(200).json(doctor);
  } catch (err) {
    res.status(500).json({ message: "Error searching for doctor number" });
  }
};

exports.deleteDoctorNumber = async (req, res) => {
  const { id } = req.params;

  try {
    const deletedDoctorNumber = await DoctorNumber.findByIdAndDelete(id);
    if (!deletedDoctorNumber) {
      return res.status(404).json({ message: "Doctor number not found" });
    }
    res.status(200).json({ message: "Doctor number deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting doctor number" });
  }
};
