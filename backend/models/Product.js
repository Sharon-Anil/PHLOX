const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String },
    price: { type: Number, required: true },
    discountPercentage: { type: Number, default: 0 },
    images: [{ type: String }],
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
    stock: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
    isConfigurable: { type: Boolean, default: false }, // for custom stitching
    configurationOptions: [
        {
            name: String, // e.g., "Size", "Collar Type", "Fitting"
            options: [String], // e.g., ["S", "M", "L"]
        }
    ]
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
