const express = require( "express");

const {createForm,getForms, getForm, updateForm, deleteForm} = require( "../admin/HotelForm/hotelFormControllers.js")

const router = express.Router();

router.route("/")
.post(createForm)
.get(getForms)

router.route("/:id")
.get(getForm)
.patch(updateForm)
.delete(deleteForm)

module.exports = router;