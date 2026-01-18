const express = require('express');
const app = express();
require('dotenv').config()
const mongoose = require('mongoose');
const cors = require('cors');
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
const path = require('path');
const fs = require('fs');

const allClientroutes = require('./src/serverroutes/allClientroutes');
const allAdminroutes = require('./src/serverroutes/allAdminroutes');

const mongoUri = process.env.MONGODB_URI; 
mongoose.connect(mongoUri, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch((err) => console.error('MongoDB connection error:', err));

app.get('/', (req, res) => {
  res.send('Hello TSMT!');
});
app.use('/uploads', express.static(path.join(__dirname, 'src', 'uploads')));


app.use('/', allClientroutes);
app.use('/', allAdminroutes);


// Start server
const PORT = process.env.PORT || 6015;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
