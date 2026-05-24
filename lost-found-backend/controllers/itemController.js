const Item = require('../models/Item');
const cloudinary = require('../config/cloudinary');
const fs = require('fs');

// @route POST /api/items
const postItem = async (req, res) => {
  const { type, itemName, category, description, location, date, postedBy, contact } = req.body;

  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Image is required' });
    }

    const uploadResult = await cloudinary.uploader.upload(req.file.path, {
      folder: 'lost-found',
      transformation: [
        { quality: 'auto' },
        { fetch_format: 'auto' },
        { width: 1000, crop: 'limit' }
      ]
    });

    fs.unlinkSync(req.file.path);

    const item = await Item.create({
      type,
      itemName,
      category,
      description,
      location,
      date,
      postedBy,
      contact,
      image: uploadResult.secure_url
    });

    res.status(201).json({ message: 'Item posted successfully', item });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route GET /api/items
// ✅ FIXED: Removed status: 'active' filter so returned items also come through
const getAllItems = async (req, res) => {
  const { type, category, location, date, search } = req.query;

  try {
    let filter = {}; // ✅ No status filter — fetch ALL items (active + returned)

    if (type) filter.type = type;
    if (category) filter.category = category;
    if (location) filter.location = { $regex: location, $options: 'i' };
    if (date) filter.date = { $gte: new Date(date) };
    if (search) {
      filter.$or = [
        { itemName: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } }
      ];
    }

    const items = await Item.find(filter).sort({ createdAt: -1 });
    res.json(items);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route GET /api/items/:id
const getItemById = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Item not found' });
    res.json(item);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route PUT /api/items/:id/returned
const markAsReturned = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Item not found' });

    item.status = 'returned';
    await item.save();

    res.json({ message: 'Item marked as returned ✅', item });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route DELETE /api/items/:id
const deleteItem = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Item not found' });

    await item.deleteOne();
    res.json({ message: 'Item deleted successfully' });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { postItem, getAllItems, getItemById, markAsReturned, deleteItem };