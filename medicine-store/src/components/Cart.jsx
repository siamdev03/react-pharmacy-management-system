import { ShoppingCart, Trash2, Receipt, CreditCard } from 'lucide-react';

export default function Cart({ cart, onCheckout, onRemoveOne }) {
  const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  return (
    <div className="w-full md:w-96 bg-white p-6 rounded-3xl shadow-xl border border-gray-100 h-fit sticky top-6">
      <h2 className="text-xl font-bold mb-6 flex items-center gap-2 border-b pb-4">
        <ShoppingCart className="text-green-600" /> Current Bill
      </h2>
      
      <div className="space-y-4 mb-8 max-h-[400px] overflow-y-auto pr-2">
        {cart.length === 0 ? (
          <div className="text-center py-10">
            <Receipt size={40} className="mx-auto text-gray-200 mb-2" />
            <p className="text-gray-400 font-medium">No items in cart</p>
          </div>
        ) : (
          cart.map(item => (
            <div key={item.id} className="flex justify-between items-center bg-gray-50 p-3 rounded-2xl border border-gray-100">
              <div>
                <p className="font-bold text-gray-700">{item.name}</p>
                <p className="text-xs text-gray-400">Qty: {item.qty} × ${item.price.toFixed(2)}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-black text-gray-800">${(item.price * item.qty).toFixed(2)}</span>
                <button 
                  onClick={() => onRemoveOne(item)} 
                  className="text-red-400 hover:text-red-600 hover:bg-red-50 p-1.5 rounded-lg transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {cart.length > 0 && (
        <div className="border-t pt-5">
          <div className="flex justify-between text-sm text-gray-500 mb-1 px-1">
            <span>Subtotal</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-2xl font-black mb-6 px-1">
            <span>Total</span>
            <span className="text-green-600">${total.toFixed(2)}</span>
          </div>
          
          <button 
            onClick={onCheckout}
            className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700 shadow-lg shadow-blue-100 transition-all active:scale-95"
          >
            <Receipt size={20} />
            Complete & Download
          </button>
          
          <p className="text-[10px] text-gray-400 text-center mt-4 uppercase tracking-[0.2em] font-bold">
            Secure Transaction
          </p>
        </div>
      )}
    </div>
  );
}