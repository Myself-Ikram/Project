const express = require( "express");
const { createUploadMiddleware } = require('../utils/imageUpload');

const {addExhibitor} = require( "../admin/Exhibitor/addExhibitor.js");
const {getAllExhibitors} = require( "../admin/Exhibitor/getAllExhibitor.js");
const {getExhibitorById} = require( "../admin/Exhibitor/getExhibitorById.js");
const {updateExhibitor} = require( "../admin/Exhibitor/updateExhibitor.js");
const {deleteExhibitor} = require( "../admin/Exhibitor/deleteExhibitor.js");

const uploadExhibitorPic = createUploadMiddleware('exhibitorPic');

const router = express.Router();

router.route("/")
.post(uploadExhibitorPic.single('profilePic'), addExhibitor)
.get(getAllExhibitors)

router.route("/:id")
.get(getExhibitorById)
.patch(uploadExhibitorPic.single('profilePic'), updateExhibitor)
.delete(deleteExhibitor)

module.exports = router;