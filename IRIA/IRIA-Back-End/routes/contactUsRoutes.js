const express = require( "express");

const {addContactUs} = require( "../admin/ContactUs/createContactUs.js");
const {fetchAllContactUs} = require( "../admin/ContactUs/getAllDetails.js");
const {fetchContactUsById} = require( "../admin/ContactUs/getById.js");
const {softDeleteContactUsStatus} = require( "../admin/ContactUs/softDeleteContactUs.js");

const router = express.Router();

router.route("/")
.post(addContactUs)
.get(fetchAllContactUs)

router.route("/:id")
.get(fetchContactUsById)
.delete(softDeleteContactUsStatus)

module.exports = router;