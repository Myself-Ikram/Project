const RegistrationCategory = require("../../models/registrationCategory");

exports.createRegistrationCategory = async (req, res) => {
  try {
    const { regiCategoryName, price, regiCategoryType } = req.body;

    if (!regiCategoryName || price == null || !regiCategoryType) {
      return res
        .status(400)
        .json({ message: "Name, price, and type are required." });
    }

    const newCategory = new RegistrationCategory({
      regiCategoryName,
      price,
      regiCategoryType,
    });

    await newCategory.save();
    return res.status(201).json({
      message: "Registration category created successfully",
      newCategory,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

exports.editRegistrationCategory = async (req, res) => {
  const { id } = req.params;
  const { regiCategoryName, price, regiCategoryType } = req.body;

  try {
    const category = await RegistrationCategory.findById(id);

    if (!category) {
      return res
        .status(404)
        .json({ message: "Registration category not found." });
    }

    category.regiCategoryName = regiCategoryName || category.regiCategoryName;
    category.price = price || category.price;
    category.regiCategoryType = regiCategoryType || category.regiCategoryType;

    await category.save();
    return res.status(200).json({
      message: "Registration category updated successfully",
      category,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

exports.deleteRegistrationCategory = async (req, res) => {
  const { id } = req.params;

  try {
    const category = await RegistrationCategory.findByIdAndDelete(id);

    if (!category) {
      return res
        .status(404)
        .json({ message: "Registration category not found." });
    }

    return res
      .status(200)
      .json({ message: "Registration category deleted successfully" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

exports.getAllRegistrationCategories = async (req, res) => {
  try {
    const categories = await RegistrationCategory.find();
    return res.status(200).json(categories);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};
