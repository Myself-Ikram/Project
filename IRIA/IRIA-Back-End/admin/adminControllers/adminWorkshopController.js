const Workshop = require("../../models/workShopModel");

exports.createWorkshop = async (req, res) => {
  try {
    const { name, description, days } = req.body;

    const newWorkshop = new Workshop({
      name,
      description,
      days: days.map((day) => ({
        dayNumber: day.dayNumber,
        slots: day.slots.map((slot) => ({
          startTime: new Date(slot.startTime),
          endTime: new Date(slot.endTime),
          status: "available",
        })),
      })),
    });

    await newWorkshop.save();

    res.status(201).json({
      message: "Workshop created successfully",
      workshop: newWorkshop,
    });
  } catch (error) {
    console.log("Error creating workshop:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

exports.getAllWorkshops = async (req, res) => {
  try {
    const workshops = await Workshop.find();

    res.status(200).json({
      message: "Workshops fetched successfully",
      workshops: workshops,
    });
  } catch (error) {
    console.log("Error fetching workshops:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

exports.updateSlot = async (req, res) => {
  try {
    const { workshopId, dayNumber, slotId, startTime, endTime, status } =
      req.body;

    const workshop = await Workshop.findById(workshopId);
    if (!workshop) {
      return res.status(404).json({ message: "Workshop not found" });
    }

    const day = workshop.days.find((d) => d.dayNumber === dayNumber);
    if (!day) {
      return res.status(404).json({ message: "Day not found" });
    }

    const slot = day.slots.id(slotId);
    if (!slot) {
      return res.status(404).json({ message: "Slot not found" });
    }

    if (startTime) slot.startTime = new Date(startTime);
    if (endTime) slot.endTime = new Date(endTime);
    if (status) slot.status = status;

    await workshop.save();

    res.status(200).json({
      message: "Slot updated successfully",
      workshop: workshop,
    });
  } catch (error) {
    console.log("Error updating slot:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

exports.addSlot = async (req, res) => {
  try {
    const { workshopId, dayNumber, startTime, endTime } = req.body;

    const workshop = await Workshop.findById(workshopId);
    if (!workshop) {
      return res.status(404).json({ message: "Workshop not found" });
    }

    const day = workshop.days.find((d) => d.dayNumber === dayNumber);
    if (!day) {
      return res.status(404).json({ message: "Day not found" });
    }

    day.slots.push({
      startTime: new Date(startTime),
      endTime: new Date(endTime),
      status: "available",
    });

    await workshop.save();

    res.status(200).json({
      message: "Slot added successfully",
      workshop: workshop,
    });
  } catch (error) {
    console.log("Error adding slot:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

exports.removeSlot = async (req, res) => {
  try {
    const { workshopId, dayNumber, slotId } = req.body;

    const workshop = await Workshop.findById(workshopId);
    if (!workshop) {
      return res.status(404).json({ message: "Workshop not found" });
    }

    const day = workshop.days.find((d) => d.dayNumber === dayNumber);
    if (!day) {
      return res.status(404).json({ message: "Day not found" });
    }

    const slotIndex = day.slots.findIndex(
      (slot) => slot._id.toString() === slotId
    );
    if (slotIndex === -1) {
      return res.status(404).json({ message: "Slot not found" });
    }

    day.slots.splice(slotIndex, 1);

    await workshop.save();

    res.status(200).json({
      message: "Slot removed successfully",
      workshop: workshop,
    });
  } catch (error) {
    console.log("Error removing slot:", error);
    res.status(500).json({ message: "Server Error" });
  }
};
