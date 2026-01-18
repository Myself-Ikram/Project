const mongoose = require('mongoose');

const FaqSchema = new mongoose.Schema({
    question: { type: String, required: true },
    answer: { type: String, required: true },
});

const VentureFaqsSchema = new mongoose.Schema({
    venture_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Venture', required: true },
    faqs: [FaqSchema],
}, { timestamps: true });

module.exports = mongoose.model('VentureFaqs', VentureFaqsSchema);
