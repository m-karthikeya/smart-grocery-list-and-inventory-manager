import mongoose from 'mongoose';

const itemSchema = new mongoose.Schema({
  user: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: false // Temporarily false until we add authentication
  },
  name: { 
    type: String, 
    required: true 
  },
  category: { 
    type: String, 
    required: true 
  },
  quantity: { 
    type: Number, 
    required: true, 
    default: 0 
  },
  unit: { 
    type: String, 
    default: 'pcs' 
  },
  minStock: { 
    type: Number, 
    required: true, 
    default: 1 
  },
  expiryDate: { 
    type: Date 
  }
}, { timestamps: true });

export default mongoose.model('Item', itemSchema);