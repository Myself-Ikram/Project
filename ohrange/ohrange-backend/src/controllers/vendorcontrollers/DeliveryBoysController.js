const DeliveryModel = require("../../models/deliveryModels/deliveryuserRegisterModel");


exports.getAllBoys = async (req, res) => {
    console.log(req.decoded.id);

    try {
        const boys = await DeliveryModel.find({ vendorId: req.decoded.id })
        res.json(boys);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};