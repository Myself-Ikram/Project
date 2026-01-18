const express = require("express");

const { addDay } = require("../admin/DayController/createDay.js");
const { fetchAllDays } = require("../admin/DayController/getAllDays.js");
const { fetchDayById } = require("../admin/DayController/getDayById.js");
const { edtiDay } = require("../admin/DayController/updateDay.js");
const { removeDay } = require("../admin//DayController/deleteDay.js");

const router = express.Router();

router.route("/").post(addDay).get(fetchAllDays);

router.route("/:id").get(fetchDayById).patch(edtiDay).delete(removeDay);

module.exports = router;
