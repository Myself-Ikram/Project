const express = require( "express");
const { createUploadMiddleware } = require('../utils/imageUpload');

const {addQuickLink} = require( "../admin/QuickLinks/addQuickLinks.js");
const {fetchAllQuickLinks} = require( "../admin/QuickLinks/getAllQuickLinks.js");
const {fetchQuickLinkById} = require( "../admin/QuickLinks/getQuickLinksById.js");
const {updateQuickLinks} = require( "../admin/QuickLinks/updateQuickLinks.js");
const {deleteQuickLinks} = require( "../admin/QuickLinks/deleteQuickLinks.js");

const uploadExhibitorPic = createUploadMiddleware('quickLinks');

const router = express.Router();

router.route("/")
.post(uploadExhibitorPic.single('file'), addQuickLink)
.get(fetchAllQuickLinks)

router.route("/:id")
.get(fetchQuickLinkById)
.patch(uploadExhibitorPic.single('file'), updateQuickLinks)
.delete(deleteQuickLinks)

module.exports = router;