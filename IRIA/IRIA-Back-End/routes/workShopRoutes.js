const express = require("express");
const router = express.Router();
const Workshop = require("../models/workShopModel");
const User = require("../models/userModel");

router.get("/get-all", async (req, res) => {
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
});

router.post("/book-slot", async (req, res) => {
  try {
    const { userId, workshopId, dayNumber, slotId } = req.body;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const workshop = await Workshop.findById(workshopId);
    if (!workshop) {
      return res.status(404).json({ message: "Workshop not found" });
    }

    const day = workshop.days.find((d) => d.dayNumber === dayNumber);
    if (!day) {
      return res.status(404).json({ message: "Day not found" });
    }

    const slot = day.slots.id(slotId);
    if (!slot || slot.status === "booked") {
      return res.status(400).json({ message: "Slot is not available" });
    }

    slot.status = "booked";
    await workshop.save();

    user.bookings.push({
      workshopId,
      dayNumber,
      slotId,
    });
    await user.save();

    res.status(200).json({
      message: "Slot booked successfully",
      user: user,
    });
  } catch (error) {
    console.log("Error booking slot:", error);
    res.status(500).json({ message: "Server Error" });
  }
});

router.get("/booked-slots/:userId", async (req, res) => {
  try {
    const userId = req.params.userId;

    const user = await User.findById(userId).populate("bookings.workshopId");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.bookings.length === 0) {
      return res.status(200).json({ message: "No slots booked yet" });
    }

    const bookedSlots = user.bookings.map((booking) => {
      const workshop = booking.workshopId;
      const day = workshop.days.find((d) => d.dayNumber === booking.dayNumber);
      const slot = day.slots.id(booking.slotId);

      return {
        workshopName: workshop.name,
        dayNumber: booking.dayNumber,
        startTime: slot.startTime,
        endTime: slot.endTime,
        status: slot.status,
      };
    });

    res.status(200).json({
      message: "Booked slots fetched successfully",
      bookedSlots: bookedSlots,
    });
  } catch (error) {
    console.log("Error fetching booked slots:", error);
    res.status(500).json({ message: "Server Error" });
  }
});

module.exports = router;
