const ClientSupport = require('../../models/ClientModels/ClientSupportModel');

// POST or UPDATE support details
exports.CreateClientSupport = async (req, res) => {
  try {
    const { email, callusOn, address, whatsappNumber } = req.body;

    if (!email || !callusOn || !address) {
      return res.status(400).json({ message: "All fields are required." });
    }

    let supportDoc = await ClientSupport.findOne();

    if (supportDoc) {
      // Update existing
      supportDoc.email = email;
      supportDoc.callusOn = callusOn;
      supportDoc.address = address;
      supportDoc.whatsappNumber = whatsappNumber;
      await supportDoc.save();
    } else {
      // Create new
      supportDoc = await ClientSupport.create({ email, callusOn, address,whatsappNumber });
    }

    res.status(200).json({ message: 'Client support info saved successfully', data: supportDoc });
  } catch (err) {
    console.error("Error saving client support info:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};

// GET support details
exports.GetClientSupportDetails = async (req, res) => {
  try {
    const supportDoc = await ClientSupport.findOne();
    if (!supportDoc) {
      return res.status(404).json({ message: "Support info not found." });
    }

    res.status(200).json({message: "Support details fetched successfully",data: supportDoc});
  } catch (err) {
    console.error("Error fetching support info:", err);
    res.status(500).json({ error: 'Internal server error' });
  }
};
