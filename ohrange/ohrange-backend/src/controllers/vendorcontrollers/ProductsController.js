// controllers/productController.js
const Product = require('../../models/vendorModels/ProductsModel');
const Category = require('../../models/adminModels/CategoryModel');
const SubCategories = require('../../models/adminModels/SubcategoryModel');
const Vendor = require('../../models/vendorModels/VendorregisterModel');
const mongoose = require('mongoose');

exports.createProduct = async (req, res) => {
  try {
    const {
      vendorId,
      categoryName,
      subcategoryName, // e.g., "Potato"
      productName,
      price,
      mrp,
      unit,tags,
      stockQuantity,
      minQtyPerOrder,
      maxQtyPerOrder,
      adminAccepted,
      adminPercentage, gstPercentage, productDetails
    } = req.body;

    // Fetch category
    const category = await Category.findOne({ title: categoryName });
    if (!category) return res.status(404).json({ message: 'Category not found' });

    // Fetch subcategory document
    const subcategory = await SubCategories.findOne({
      categoryId: category._id,
      'subcategoryName.name': subcategoryName
    });
    if (!subcategory) return res.status(404).json({ message: 'Subcategory not found' });

    // Extract selected subcategory item from array
    const selectedItem = subcategory.subcategoryName.find(
      item => item.name === subcategoryName
    );
    if (!selectedItem) {
      return res.status(404).json({ message: 'Subcategory item not found' });
    }

    // Optional file uploads
    const productImages = req.files && req.files.length > 0
      ? req.files.map(file => `/uploads/productimages/${file.filename}`)
      : [];

    const newProduct = new Product({
      vendorId,
      categoryId: category._id,
      subcategoryId: subcategory._id,
      subcategoryItem: {
        _id: selectedItem._id,
        name: selectedItem.name
      },
      productName,
      price,
      mrp,
      unit,tags,
      stockQuantity,
      minQtyPerOrder,
      maxQtyPerOrder,
      productImages,
      adminAccepted,adminPercentage, gstPercentage, productDetails
    });

    await newProduct.save();

    res.status(201).json({ message: 'Product created successfully', product: newProduct });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find()
      .populate('categoryId', 'title')
      .populate('vendorId', 'username email');

    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getProductsByVendor = async (req, res) => {
  try {
    const { vendorId } = req.params;

    const products = await Product.find({ vendorId })
      .populate('categoryId', 'title')
      .populate('vendorId', 'username email');
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getSpecificProductDetail = async (req, res) => {
  try {
    const { id } = req.params;
    console.log("Product ID:", id);

    const product = await Product.findById(id).populate('categoryId', 'title');

    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    res.json({ product });
  } catch (err) {
    console.error("Error fetching product:", err);
    res.status(500).json({ error: err.message });
  }
};


exports.updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    // Fetch existing product to retain old images
    const existingProduct = await Product.findById(id);
    if (!existingProduct) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Handle new image upload
    if (req.files && req.files.length > 0) {
      const newImages = req.files.map(file => `/uploads/productimages/${file.filename}`);

      // Combine existing and new images
      updates.productImages = [...(existingProduct.productImages || []), ...newImages];
    } else {
      // Keep existing images if no new ones are uploaded
      updates.productImages = existingProduct.productImages;
    }

    const updatedProduct = await Product.findByIdAndUpdate(id, updates, { new: true });

    res.json({ message: 'Product updated', product: updatedProduct });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Product.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: 'Product not found' });

    res.json({ message: 'Product deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.softDeleteProduct = async (req, res) => {
  const productId = req.params.id;

  if (!mongoose.Types.ObjectId.isValid(productId)) {
    return res.status(400).json({ message: 'Invalid product ID' });
  }

  try {
    const updatedProduct = await Product.findByIdAndUpdate(
      productId,
      { isDeleted: true },
      { new: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json({
      message: 'Product marked as deleted',
      product: updatedProduct
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete product', error });
  }
};


const haversineDistance = (lat1, lon1, lat2, lon2) => {
  const toRad = angle => (angle * Math.PI) / 180;

  const R = 6371e3; // Earth radius in meters
  const φ1 = toRad(lat1);
  const φ2 = toRad(lat2);
  const Δφ = toRad(lat2 - lat1);
  const Δλ = toRad(lon2 - lon1);

  const a = Math.sin(Δφ/2) * Math.sin(Δφ/2) +
            Math.cos(φ1) * Math.cos(φ2) * 
            Math.sin(Δλ/2) * Math.sin(Δλ/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));

  const d = R * c;
  return d; 
};
exports.getProductswithLocation = async (req, res) => {
  try {
    const { lat, long } = req.query;
    console.log("Query received:", req.query);

    if (!lat || !long) {
      return res.status(400).json({ message: 'Latitude and longitude are required' });
    }

    const userLatitude = parseFloat(lat);
    const userLongitude = parseFloat(long);
    console.log(`📍 User Location: Latitude: ${userLatitude}, Longitude: ${userLongitude}`);

    // Step 1: Get all approved vendors
    const approvedVendors = await Vendor.find({ isApproved: true });

    // Step 2: Calculate distance for each vendor
    const vendorsWithDistance = approvedVendors.map(vendor => {
      const vendorLat = parseFloat(vendor.latitude);
      const vendorLong = parseFloat(vendor.longitude);
      const distance = haversineDistance(userLatitude, userLongitude, vendorLat, vendorLong);

      // Log vendor info and distance
      console.log(`📦 Vendor: ${vendor.username}`);
      console.log(`   - Location: Latitude: ${vendorLat}, Longitude: ${vendorLong}`);
      console.log(`   - Distance to user: ${distance.toFixed(2)} meters`);

      return { vendor, distance };
    });

    // Step 3: Filter vendors within 3 km (3000 meters)
    const nearbyVendors = vendorsWithDistance
      .filter(v => v.distance <= 3000)
      .sort((a, b) => a.distance - b.distance); // Sort by closest

    if (nearbyVendors.length === 0) {
      return res.status(404).json({ message: 'No vendors found nearby' });
    }

    // Step 4: Use only the closest vendor
    const closestVendor = nearbyVendors[0];
    const vendorId = closestVendor.vendor._id;
    console.log(`✅ Closest Vendor ID: ${vendorId}, Distance: ${closestVendor.distance.toFixed(2)} meters`);

    // Step 5: Get products for this vendor
    const products = await Product.find({
      vendorId,
      adminAccepted: true,
      isDeleted: false,
    }).populate('categoryId subcategoryId');

    return res.json({ products });
  } catch (error) {
    console.error('❌ Error fetching nearby products:', error);
    res.status(500).json({ message: 'Server error' });
  }
};


// exports.getProductswithLocation = async (req, res) => {
//   try {
//     const { lat, long, subcategoryId } = req.query;

//     if (!lat || !long) {
//       return res.status(400).json({ message: 'Latitude and longitude are required' });
//     }

//     if (subcategoryId && !mongoose.Types.ObjectId.isValid(subcategoryId)) {
//       return res.status(400).json({ message: 'Invalid subcategoryId' });
//     }

//     const userLatitude = parseFloat(lat);
//     const userLongitude = parseFloat(long);

//     // Step 1: Get all approved vendors
//     const approvedVendors = await Vendor.find({ isApproved: true });

//     // Step 2: Calculate distance for each vendor
//     const vendorsWithDistance = approvedVendors.map(vendor => {
//       const vendorLat = parseFloat(vendor.latitude);
//       const vendorLong = parseFloat(vendor.longitude);
//       const distance = haversineDistance(userLatitude, userLongitude, vendorLat, vendorLong);
//       return { vendor, distance };
//     });

//     // Step 3: Filter vendors within 3 km (3000 meters)
//     const nearbyVendors = vendorsWithDistance.filter(v => v.distance <= 3000);

//     if (nearbyVendors.length === 0) {
//       return res.status(404).json({ message: 'No vendors found nearby' });
//     }

//     // Step 4: Extract vendor IDs
//     const vendorIds = nearbyVendors.map(v => v.vendor._id);

//     // Step 5: Build query object
//     const query = {
//       vendorId: { $in: vendorIds },
//       status: true
//     };

//     // Apply subcategoryId filter if provided
//     if (subcategoryId) {
//       query.subcategoryId = subcategoryId;
//     }

//     // Step 6: Get filtered products
//     const products = await Product.find(query)
//       .populate('vendorId categoryId subcategoryId');

//     return res.json({ products });
//   } catch (error) {
//     console.error('Error fetching nearby products:', error);
//     res.status(500).json({ message: 'Server error' });
//   }
// };


exports.ApproveProductsByAdmin = async (req, res) => {
  try {
    const { adminPercentage, adminAccepted, gstPercentage } = req.body;

    const update = {};
    if (adminPercentage !== undefined) update.adminPercentage = adminPercentage;
    if (gstPercentage !== undefined) update.gstPercentage = gstPercentage;
    if (adminAccepted !== undefined) update.adminAccepted = adminAccepted;

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      { $set: update },
      { new: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json(updatedProduct);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}