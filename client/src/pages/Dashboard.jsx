import { useState, useEffect } from 'react';
import axios from 'axios';
import { Trash2, Plus, Minus, Upload } from 'lucide-react';

export default function Dashboard() {
  const [items, setItems] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    quantity: '',
    unit: 'pcs',
    minStock: '',
    expiryDate: ''
  });

  const token = localStorage.getItem('token');

  const fetchItems = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/items', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setItems(res.data);
    } catch (error) {
      console.error("Error fetching items", error);
    }
  };

  useEffect(() => {
    fetchItems();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddItem = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/items', formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setFormData({
        name: '', category: '', quantity: '', unit: 'pcs', minStock: '', expiryDate: ''
      });
      fetchItems();
    } catch (error) {
      console.error("Error adding item", error);
    }
  };

  const handleUpdateQuantity = async (id, currentQty, change) => {
    const newQty = currentQty + change;
    if (newQty < 0) return;
    
    try {
      await axios.put(`http://localhost:5000/api/items/${id}`, 
        { quantity: newQty },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchItems();
    } catch (error) {
      console.error("Error updating quantity", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/items/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchItems();
    } catch (error) {
      console.error("Error deleting item", error);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      const text = event.target.result;
      const rows = text.split('\n').filter(row => row.trim() !== '');
      
      // Remove header row
      rows.shift(); 

      const parsedItems = rows.map(row => {
        const cols = row.split(',');
        return {
          name: cols[0]?.trim(),
          category: cols[1]?.trim(),
          quantity: Number(cols[2]?.trim()),
          unit: cols[3]?.trim(),
          minStock: Number(cols[4]?.trim()),
          expiryDate: cols[5]?.trim() || null
        };
      }).filter(item => item.name && item.category); // Filter out empty/invalid rows

      try {
        await axios.post('http://localhost:5000/api/items/bulk', { items: parsedItems }, {
          headers: { Authorization: `Bearer ${token}` }
        });
        fetchItems();
        e.target.value = null; // Reset file input
      } catch (error) {
        console.error("Error uploading CSV data", error);
      }
    };
    reader.readAsText(file);
  };

  const lowStock = items.filter(item => item.quantity <= item.minStock);

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Header section */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Smart Grocery & Inventory Manager</h1>
        <div>
          <label className="cursor-pointer bg-green-600 text-white px-4 py-2 rounded shadow hover:bg-green-700 transition font-medium flex items-center">
            <Upload className="w-4 h-4 mr-2" />
            Import CSV
            <input 
              type="file" 
              accept=".csv" 
              className="hidden" 
              onChange={handleFileUpload} 
            />
          </label>
        </div>
      </div>
      
      {/* Top Dashboards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-blue-500">
          <h2 className="text-xl font-semibold text-gray-700">Total Items in Stock</h2>
          <p className="text-5xl font-bold text-blue-600 mt-4">{items.length}</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-red-500 max-h-48 overflow-y-auto">
          <h2 className="text-xl font-semibold text-red-600">Low Stock Alerts</h2>
          {lowStock.length === 0 ? (
            <p className="mt-4 text-gray-500 font-medium">All stock levels look good!</p>
          ) : (
            <ul className="mt-4 space-y-3">
              {lowStock.map(item => (
                <li key={item._id} className="flex justify-between items-center border-b pb-2">
                  <span className="font-medium text-gray-700">{item.name}</span>
                  <span className="bg-red-100 text-red-600 py-1 px-3 rounded-full text-sm font-bold">
                    {item.quantity} {item.unit} left (Min: {item.minStock})
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Main Content Split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Form Section */}
        <div className="bg-white p-6 rounded-lg shadow-md h-fit">
          <h2 className="text-xl font-semibold mb-4 text-gray-700">Add New Item</h2>
          <form onSubmit={handleAddItem} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Item Name</label>
              <input type="text" name="name" value={formData.name} onChange={handleInputChange} required className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-blue-500" placeholder="e.g. Milk" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Category</label>
              <select name="category" value={formData.category} onChange={handleInputChange} required className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-blue-500">
                <option value="" disabled>Select Category</option>
                <option value="Dairy">Dairy</option>
                <option value="Vegetables">Vegetables</option>
                <option value="Grains">Grains</option>
                <option value="Meat">Meat</option>
                <option value="Snacks">Snacks</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="flex gap-4">
              <div className="w-1/2">
                <label className="block text-sm font-medium text-gray-600 mb-1">Quantity</label>
                <input type="number" name="quantity" value={formData.quantity} onChange={handleInputChange} required min="0" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-blue-500" />
              </div>
              <div className="w-1/2">
                <label className="block text-sm font-medium text-gray-600 mb-1">Unit</label>
                <select name="unit" value={formData.unit} onChange={handleInputChange} className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-blue-500">
                  <option value="pcs">pcs</option>
                  <option value="kg">kg</option>
                  <option value="g">g</option>
                  <option value="L">L</option>
                  <option value="ml">ml</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Min Stock Alert Level</label>
              <input type="number" name="minStock" value={formData.minStock} onChange={handleInputChange} required min="0" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Expiry Date (Optional)</label>
              <input type="date" name="expiryDate" value={formData.expiryDate} onChange={handleInputChange} className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-blue-500" />
            </div>
            <button type="submit" className="w-full bg-blue-600 text-white font-medium py-2 rounded hover:bg-blue-700 transition">
              Add to Inventory
            </button>
          </form>
        </div>

        {/* List Section */}
        <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md max-h-[600px] overflow-y-auto">
          <h2 className="text-xl font-semibold mb-4 text-gray-700">Current Stock</h2>
          {items.length === 0 ? (
            <p className="text-gray-500">Your inventory is empty. Add items to see them here.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-gray-50 sticky top-0">
                  <tr className="border-b-2 border-gray-200">
                    <th className="py-2 px-2 text-gray-600 font-medium">Item</th>
                    <th className="py-2 px-2 text-gray-600 font-medium">Category</th>
                    <th className="py-2 px-2 text-gray-600 font-medium text-center">Quantity</th>
                    <th className="py-2 px-2 text-gray-600 font-medium text-center">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => (
                    <tr key={item._id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-2">
                        <div className="font-medium text-gray-800">{item.name}</div>
                        {item.expiryDate && (
                          <div className="text-xs text-gray-500">
                            Exp: {new Date(item.expiryDate).toLocaleDateString()}
                          </div>
                        )}
                      </td>
                      <td className="py-3 px-2 text-gray-600">{item.category}</td>
                      <td className="py-3 px-2">
                        <div className="flex items-center justify-center space-x-2">
                          <button onClick={() => handleUpdateQuantity(item._id, item.quantity, -1)} className="p-1 bg-gray-200 rounded hover:bg-gray-300">
                            <Minus className="w-4 h-4 text-gray-700" />
                          </button>
                          <span className="w-16 text-center font-medium">
                            {item.quantity} <span className="text-xs text-gray-500">{item.unit}</span>
                          </span>
                          <button onClick={() => handleUpdateQuantity(item._id, item.quantity, 1)} className="p-1 bg-gray-200 rounded hover:bg-gray-300">
                            <Plus className="w-4 h-4 text-gray-700" />
                          </button>
                        </div>
                      </td>
                      <td className="py-3 px-2 text-center">
                        <button onClick={() => handleDelete(item._id)} className="p-2 text-red-500 hover:bg-red-50 rounded transition">
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
        
      </div>
    </div>
  );
}