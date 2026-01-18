  const mongoose = require('mongoose');
  const bcrypt = require('bcrypt');

  const userSchema = new mongoose.Schema({
      phoneNumber: { type: String, required: true, unique: true },
      username: { type: String },
      address: [{       
        type: { type: String },  
        fullName:{type:String},
        phoneNumber:{type:String},                
        houseNo: { type: String },
        area: { type: String },
        city: { type: String },
        pincode: { type: String },
        landmark: { type: String },
        state: { type: String },
        country:{ type: String },
        latitude: { type: String },
        longitude: { type: String },
        active: { type: Boolean, default: false },
      }],
      walletBalance: { type: Number, default: 50 },
      deviceToken:{
        type:String,  
      },
      registrationDate: { type: Date, default: Date.now }
    });
    
    userSchema.pre('save', async function (next) {
      const user = this;
      if (user.isModified('password')) {
        user.password = await bcrypt.hash(user.password, 10); // Adjust the salt rounds if necessary
      }
      next();
    });
    
  module.exports = mongoose.model('User', userSchema);

