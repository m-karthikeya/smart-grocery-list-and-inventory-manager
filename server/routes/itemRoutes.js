import express from 'express';
import Item from '../models/Item.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Route: GET /api/items
// Purpose: Get all items for the logged-in user
router.get('/', protect, async (req, res) => {
  try {
    const items = await Item.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (error) { 
    res.status(500).json({ message: error.message }); 
  }
});

// Route: POST /api/items
// Purpose: Add a new single grocery item
router.post('/', protect, async (req, res) => {
  try {
    const { name, category, quantity, unit, minStock, expiryDate } = req.body;
    
    const item = await Item.create({
      user: req.user, 
      name, 
      category, 
      quantity, 
      unit, 
      minStock, 
      expiryDate
    });
    
    res.status(201).json(item);
  } catch (error) { 
    res.status(500).json({ message: error.message }); 
  }
});

// Route: POST /api/items/bulk
// Purpose: Add multiple items at once via CSV import
router.post('/bulk', protect, async (req, res) => {
  try {
    const { items } = req.body;
    
    if (!items || !Array.isArray(items)) {
      return res.status(400).json({ message: 'Invalid data format' });
    }

    const itemsWithUser = items.map(item => ({
      ...item,
      user: req.user
    }));

    const insertedItems = await Item.insertMany(itemsWithUser);
    res.status(201).json(insertedItems);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Route: PUT /api/items/:id
// Purpose: Update item quantity
router.put('/:id', protect, async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    
    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }
    
    item.quantity = req.body.quantity !== undefined ? req.body.quantity : item.quantity;
    
    await item.save();
    res.json(item);
  } catch (error) { 
    res.status(500).json({ message: error.message }); 
  }
});

// Route: DELETE /api/items/:id
// Purpose: Delete an item
router.delete('/:id', protect, async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    
    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }
    
    await item.deleteOne();
    res.json({ message: 'Item removed successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;