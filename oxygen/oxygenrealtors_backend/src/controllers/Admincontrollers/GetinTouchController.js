const GetInTouch = require('../../models/Adminmodels/GetinTouchModel');

exports.createGetInTouch = async (req, res) => {
  try {
    const { name, email, phoneNumber } = req.body;

    const newMessage = new GetInTouch({
      name,
      email,
      phoneNumber,
    });

    const savedMessage = await newMessage.save();
    res.status(201).json(savedMessage);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllGetInTouch = async (req, res) => {
  try {
    const { isCleared } = req.query;
    let filter = {};
    if (typeof isCleared !== 'undefined') {
      filter.isCleared = isCleared === 'true';
    }

    const messages = await GetInTouch.find(filter).sort({ createdAt: -1 });
    res.status(200).json(messages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateGetInTouch = async (req, res) => {
  try {
    const { isCleared } = req.body;

    if (typeof isCleared === 'undefined') {
      return res.status(400).json({ error: 'isCleared field is required' });
    }

    const updatedMessage = await GetInTouch.findByIdAndUpdate(
      req.params.id,
      { isCleared },
      { new: true }
    );

    if (!updatedMessage) {
      return res.status(404).json({ error: 'Message not found' });
    }

    res.status(200).json(updatedMessage);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
