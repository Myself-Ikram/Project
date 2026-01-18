const express = require("express");

const {getNonSpeakerSchedules} = require("../admin/MobileViewSpeakerAndDelegate/getDelegateSchedules");
const {getSpeakerSchedules} = require("../admin/MobileViewSpeakerAndDelegate/getSpeakerSchedules");
const {updateSelectionFlagsController} = require("../admin/MobileViewSpeakerAndDelegate/updateSelectionFlagsController");

const router = express.Router();

router.get("/delegate", getNonSpeakerSchedules);
router.get("/speaker", getSpeakerSchedules);
router.post("/", updateSelectionFlagsController);

module.exports = router;
