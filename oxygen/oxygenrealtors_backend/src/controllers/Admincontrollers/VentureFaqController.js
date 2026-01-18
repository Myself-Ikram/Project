const VentureFaqs = require('../../models/Adminmodels/VentureFaqsModel');

// Get all FAQs for a venture
exports.getFaqs = async (req, res) => {
    try {
        const { ventureId } = req.params;
        const data = await VentureFaqs.findOne({ venture_id: ventureId });
        if (!data) return res.status(404).json({ message: 'FAQ document not found' });
        res.json(data.faqs);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Add new FAQ
exports.addFaq = async (req, res) => {
    try {
        const { ventureId } = req.params;
        const { question, answer } = req.body;

        let faqDoc = await VentureFaqs.findOne({ venture_id: ventureId });

        if (!faqDoc) {
            // If no document exists, create a new one with this FAQ
            faqDoc = new VentureFaqs({
                venture_id: ventureId,
                faqs: [{ question, answer }],
            });
            await faqDoc.save();
        } else {
            // If exists, push new FAQ into existing document
            faqDoc.faqs.push({ question, answer });
            await faqDoc.save();
        }

        res.status(200).json(faqDoc.faqs);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


// Update FAQ
exports.updateFaq = async (req, res) => {
    try {
        const { ventureId, faqId } = req.params;
        const { question, answer } = req.body;
        const data = await VentureFaqs.findOneAndUpdate(
            { venture_id: ventureId, 'faqs._id': faqId },
            {
                $set: {
                    'faqs.$.question': question,
                    'faqs.$.answer': answer,
                },
            },
            { new: true }
        );
        res.json(data.faqs);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Delete FAQ
exports.deleteFaq = async (req, res) => {
    try {
        const { ventureId, faqId } = req.params;
        const data = await VentureFaqs.findOneAndUpdate(
            { venture_id: ventureId },
            { $pull: { faqs: { _id: faqId } } },
            { new: true }
        );
        res.json(data.faqs);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
