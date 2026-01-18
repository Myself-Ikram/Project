const express = require( "express");
const { createUploadMiddleware } = require("../utils/imageUpload.js");

const {addOrganizationCom} = require( "../admin/OrganizationCom/addOrganizationCom.js");
const {getAllOrganizationComs} = require( "../admin/OrganizationCom/getAllOrganizationCom.js");
const {getOrganizationComById} = require( "../admin/OrganizationCom/getOrganizationComById.js");
const {updateOrganizationCom} = require( "../admin/OrganizationCom/updateOrganizationCom.js");
const {deleteOrganizationCom} = require( "../admin/OrganizationCom/deleteOrganizationCom.js");

const uploadExhibitorPic = createUploadMiddleware('organizationComPic');

const router = express.Router();

router.route("/")
.post(uploadExhibitorPic.single('profilePic'), addOrganizationCom)
.get(getAllOrganizationComs)

router.route("/:id")
.get(getOrganizationComById)
.patch(uploadExhibitorPic.single('profilePic'), updateOrganizationCom)
.delete(deleteOrganizationCom)

module.exports = router;