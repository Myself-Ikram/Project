const express = require( "express");
const { createUploadMiddleware } = require('../utils/imageUpload');

const {addDownload} = require( "../admin/Downloads/addDownloads.js");
const {fetchAllDownloads} = require( "../admin/Downloads/getAllDownloads.js");
const {fetchDownloadById} = require( "../admin/Downloads/getDownloadsById.js");
const {updateDownloads} = require( "../admin/Downloads/updateDownloads.js");
const {deleteDownloads} = require( "../admin/Downloads/deleteDownloads.js");

const uploadExhibitorPic = createUploadMiddleware('downloads');

const router = express.Router();

router.route("/")
.post(uploadExhibitorPic.single('file'), addDownload)
.get(fetchAllDownloads)

router.route("/:id")
.get(fetchDownloadById)
.patch(uploadExhibitorPic.single('file'), updateDownloads)
.delete(deleteDownloads)

module.exports = router;