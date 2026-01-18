const express = require( "express");
const { createUploadMiddleware } = require('../utils/imageUpload');

const {addAbstract} = require( "../admin/Abstract/addAbstract.js");
const {getAllAbstracts} = require( "../admin/Abstract/getAllAbstract.js");
const {getAbstractById} = require( "../admin/Abstract/getAbstractById.js");
const {updateAbstract} = require( "../admin/Abstract/updateAbstract.js");
const {deleteAbstract} = require( "../admin/Abstract/deleteAbstract.js");

const uploadAbstractPic = createUploadMiddleware('abstractDocument');

const router = express.Router();

router.route("/")
.post(uploadAbstractPic.single('document'), addAbstract)
.get(getAllAbstracts)

router.route("/:id")
.get(getAbstractById)
.patch(uploadAbstractPic.single('document'), updateAbstract)
.delete(deleteAbstract)

module.exports = router;