const express = require('express');
const app = express();
require('dotenv').config()
const mongoose = require('mongoose');
const cors = require('cors');
const allAdminroutes = require('./src/serverroutes/allAdminroutes');
const allUserroutes = require('./src/serverroutes/allUserRoutes');
const allVendorRoutes = require('./src/serverroutes/allVendorRoutes');
const allUnregisteredRoutes = require('./src/serverroutes/allUnregisteredRoutes');
const alldeliveryappRoutes = require('./src/serverroutes/alldeliveryappRoutes')
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
const path = require('path');
const fs = require('fs');

const mongoUri = process.env.MONGODB_URI; 
mongoose.connect(mongoUri, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch((err) => console.error('MongoDB connection error:', err));

app.get('/', (req, res) => {
  res.send('Hello ohrange!');
});

app.use(
    '/uploads/bannerimages',
  express.static(path.join(__dirname, 'src', 'routes', 'uploads', 'bannerimages'))
  );
app.use('/uploads/pancardimages', express.static(path.join(__dirname, 'src', 'routes', 'uploads', 'pancardimages')));

app.use(
    '/uploads/subcategoryimages',
  express.static(path.join(__dirname, 'src', 'routes', 'uploads', 'subcategoryimages'))
  );
app.use(
    '/uploads/productimages',
    express.static(path.join(__dirname, 'src', 'routes', 'uploads','productimages'))
  );

app.use('/',allAdminroutes )
app.use('/',allUserroutes); 
app.use('/',allVendorRoutes); 
app.use('/', allUnregisteredRoutes)
app.use('/', alldeliveryappRoutes)


// Start server
const PORT = process.env.PORT || 5700;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
