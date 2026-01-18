const express = require('express');
const router = express.Router();

const app = express();
const path = require('path');
const fs = require('fs');
app.use(express.json());
const UnRegisteredRoutes = require('../routes/vendorroutes/UnRegisteredRoutes')

router.use('/unregistered', UnRegisteredRoutes);

  module.exports = router;