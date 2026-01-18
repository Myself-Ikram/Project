const express = require('express');
const router = express.Router();

const app = express();
const path = require('path');
const fs = require('fs');
const Adminregisterroute = require('../routes/Adminroutes/Adminregisterroute')
const Ventureroutes = require('../routes/Adminroutes/Ventureroutes');
const { authenticateAdmin } = require('../middlewares/authmiddleware');
const VentureDesignroutes = require("../routes/Adminroutes/VentureDesignroutes")
const ContactsupportRoutes = require("../routes/Adminroutes/ContactsupportRoutes")
const GetinTouchroutes = require("../routes/Adminroutes/GetinTouchroutes")
const VentureFaqs = require('../routes/Adminroutes/VentureFaqs')
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

router.use('/admin/auth', Adminregisterroute);
router.use('/admin/ventures', authenticateAdmin, Ventureroutes)
router.use('/admin/venture/design', authenticateAdmin, VentureDesignroutes)
router.use('/admin/faqs', authenticateAdmin, VentureFaqs);
router.use('/admin/contact/support', authenticateAdmin, ContactsupportRoutes)
router.use('/admin/getintouch', authenticateAdmin, GetinTouchroutes)

module.exports = router;