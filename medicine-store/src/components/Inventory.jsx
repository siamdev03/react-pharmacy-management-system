import { Plus, Search, Trash2, ShoppingCart, RefreshCw } from 'lucide-react';
import { useState } from 'react';

export default function Inventory({ medicines, onAddToCart, onTriggerAdd, onUpdateStock, onDelete }) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredMeds = medicines.filter(m => 
    m.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex-1 bg-white p-8 rounded-[2.5rem] shadow-xl border border-gray-100">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-black text-gray-900">Pharmacy Stock</h2>
          <p className="text-gray-400 text-xs font-bold tracking-widest">REAL-TIME INVENTORY</p>
        </div>
        <button 
          onClick={onTriggerAdd}
          className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-blue-700 transition-all shadow-lg active:scale-95"
        >
          <Plus size={20} /> Add New
        </button>
      </div>

      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={20} />
        <input 
          type="text" 
          placeholder="Search inventory..."
          className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-gray-50 rounded-2xl focus:border-blue-500 outline-none transition-all"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-50">
              <th className="pb-4">Product Name</th>
              <th className="pb-4">Current Stock</th>
              <th className="pb-4">Price</th>
              <th className="pb-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {filteredMeds.map((med) => (
              <tr key={med.id} className="group hover:bg-blue-50/30 transition-all">
                <td className="py-4 font-bold text-gray-800">{med.name}</td>
                <td className="py-4">
                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black ${
                      med.stock < 10 ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'
                    }`}>
                      {med.stock} UNITS
                    </span>
                    {/* UPDATE STOCK BUTTON */}
                    <button 
                      onClick={() => onUpdateStock(med)}
                      className="text-gray-300 hover:text-blue-600 transition-colors p-1"
                      title="Update Stock"
                    >
                      <RefreshCw size={14} />
                    </button>
                  </div>
                </td>
                <td className="py-4 font-bold text-gray-600">${med.price.toFixed(2)}</td>
                <td className="py-4 text-right flex justify-end gap-2">
                  <button 
                    onClick={() => onAddToCart(med)}
                    className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-all shadow-sm"
                  >
                    <ShoppingCart size={18} />
                  </button>
                  <button 
                    onClick={() => onDelete(med.id)}
                    className="p-2 bg-red-50 text-red-400 rounded-lg hover:bg-red-500 hover:text-white transition-all opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}