const Venture = require('../../models/Adminmodels/VentureModel');
const path = require('path');
const fs = require('fs');

exports.AddGalleryImages = async (req, res) => {
    try {
        const { id } = req.params;
        const venture = await Venture.findById(id);
        if (!venture) return res.status(404).json({ message: 'Venture not found' });

        const newImages = req.files.map(file =>
            path.join('/uploads', 'ventureimages', file.filename).replace(/\\/g, '/')
        );

        if ((venture.gallery.length + newImages.length) > 5) {
            // Delete newly uploaded files to clean up
            newImages.forEach(img => {
                const fullPath = path.join(__dirname, '..', '..', img);
                if (fs.existsSync(fullPath)) fs.unlinkSync(fullPath);
            });
            return res.status(400).json({ message: 'Gallery can have a maximum of 5 images' });
        }

        venture.gallery.push(...newImages);
        await venture.save();
        res.status(200).json({ message: 'Images added to gallery', gallery: venture.gallery });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.GetGalleryImages = async (req, res) => {
    try {
        const { id } = req.params;
        const venture = await Venture.findById(id);
        if (!venture) return res.status(404).json({ message: 'Venture not found' });

        res.status(200).json({ gallery: venture.gallery });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.DeleteGalleryImage = async (req, res) => {
    try {
        const { id, imageName } = req.params;
        const venture = await Venture.findById(id);
        if (!venture) return res.status(404).json({ message: 'Venture not found' });

        const imagePath = `/uploads/ventureimages/${imageName}`;
        const index = venture.gallery.indexOf(imagePath);
        if (index === -1) return res.status(404).json({ message: 'Image not found in gallery' });

        venture.gallery.splice(index, 1);
        await venture.save();

        const fullPath = path.join(__dirname, '..', '..', imagePath);
        if (fs.existsSync(fullPath)) fs.unlinkSync(fullPath);

        res.status(200).json({ message: 'Image deleted successfully', gallery: venture.gallery });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
