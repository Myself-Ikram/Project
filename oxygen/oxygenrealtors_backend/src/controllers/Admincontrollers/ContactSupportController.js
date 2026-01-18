const ContactSupport = require('../../models/Adminmodels/ContactSupportModel');

exports.createContactSupport = async (req, res) => {
  try {
    const { address, phoneNumber, email, linkedin, instagram, twitter } = req.body;

    const newContactSupport = new ContactSupport({
      address,
      phoneNumber,
      email,
      linkedin,
      instagram,
      twitter,
    });

    const savedContactSupport = await newContactSupport.save();
    res.status(201).json(savedContactSupport);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getContactSupport = async (req, res) => {
  try {
    const contactSupport = await ContactSupport.find();
    if (!contactSupport || contactSupport.length === 0) {
      return res.status(404).json({ message: 'No contact support information found.' });
    }
    res.status(200).json(contactSupport);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateContactSupport = async (req, res) => {
  try {
    const { address, phoneNumber, email, linkedin, instagram, twitter } = req.body;

    const updates = {};
    if (address) updates.address = address;
    if (phoneNumber) updates.phoneNumber = phoneNumber;
    if (email) updates.email = email;
    if (linkedin) updates.linkedin = linkedin;
    if (instagram) updates.instagram = instagram;
    if (twitter) updates.twitter = twitter;

    const updatedContactSupport = await ContactSupport.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { new: true }
    );

    if (!updatedContactSupport) {
      return res.status(404).json({ error: 'Contact Support not found' });
    }

    res.status(200).json(updatedContactSupport);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

