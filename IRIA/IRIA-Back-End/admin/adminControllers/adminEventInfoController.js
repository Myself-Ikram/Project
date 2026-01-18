const EventInfo = require("../../models/eventInfoModal");

exports.createEvent = async (req, res) => {
  try {
    const { title, description } = req.body;
    const newEvent = new EventInfo({ title, description });
    await newEvent.save();
    res.status(201).json({ message: "Event created", event: newEvent });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error creating event", error: error.message });
  }
};

exports.getAllEvents = async (req, res) => {
  try {
    const events = await EventInfo.find();
    res.status(200).json(events);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching events", error: error.message });
  }
};

exports.updateEvent = async (req, res) => {
  try {
    const { title, description } = req.body;
    const updatedEvent = await EventInfo.findByIdAndUpdate(
      req.params.id,
      { title, description },
      { new: true }
    );
    if (!updatedEvent)
      return res.status(404).json({ message: "Event not found" });
    res.status(200).json({ message: "Event updated", event: updatedEvent });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error updating event", error: error.message });
  }
};

exports.deleteEvent = async (req, res) => {
  try {
    const deletedEvent = await EventInfo.findByIdAndDelete(req.params.id);
    if (!deletedEvent)
      return res.status(404).json({ message: "Event not found" });
    res.status(200).json({ message: "Event deleted" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error deleting event", error: error.message });
  }
};
