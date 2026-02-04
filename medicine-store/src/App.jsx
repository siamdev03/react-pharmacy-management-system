import { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import Inventory from './components/Inventory';
import Cart from './components/Cart';
import Dashboard from './components/Dashboard';
import Login from './components/Login';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  
  // Exchange Rate: 1 USD = 120 BDT
  const BDT_RATE = 120; 

  // --- STATE INITIALIZATION ---
  const [medicines, setMedicines] = useState(() => {
    const saved = localStorage.getItem('pharma_inventory');
    return saved ? JSON.parse(saved) : [
      { id: 1, name: "Amoxicillin 500mg", stock: 15, price: 12.50, category: "Antibiotics" },
      { id: 2, name: "Ibuprofen 400mg", stock: 50, price: 8.00, category: "Painkillers" },
      { id: 3, name: "Vitamin C 1000mg", stock: 100, price: 15.00, category: "Vitamins" }
    ];
  });

  const [salesHistory, setSalesHistory] = useState(() => {
    const savedSales = localStorage.getItem('pharma_sales');
    return savedSales ? JSON.parse(savedSales) : [];
  });

  const [cart, setCart] = useState([]);

  // --- PERSISTENCE ---
  useEffect(() => {
    localStorage.setItem('pharma_inventory', JSON.stringify(medicines));
    localStorage.setItem('pharma_sales', JSON.stringify(salesHistory));
  }, [medicines, salesHistory]);

  const Toast = Swal.mixin({
    toast: true,
    position: 'top-end',
    showConfirmButton: false,
    timer: 2000,
    timerProgressBar: true
  });

  // --- 1. THE INVOICE GENERATOR ---
  const generateInvoice = (currentCart) => {
    const totalUSD = currentCart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const totalBDT = totalUSD * BDT_RATE;
    const invId = `MF-${Math.floor(100000 + Math.random() * 900000)}`;
    const date = new Date().toLocaleString();

    const printWindow = window.open('', '_blank');
    const invoiceHTML = `
      <html>
        <head>
          <title>Invoice ${invId}</title>
          <style>
            body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 40px; color: #1e293b; }
            .header { border-bottom: 4px solid #2563eb; padding-bottom: 20px; display: flex; justify-content: space-between; align-items: center; }
            .brand h1 { margin: 0; color: #2563eb; font-size: 28px; }
            table { width: 100%; border-collapse: collapse; margin: 30px 0; }
            th { background: #f8fafc; text-align: left; padding: 12px; border-bottom: 2px solid #e2e8f0; font-size: 12px; }
            td { padding: 12px; border-bottom: 1px solid #f1f5f9; font-size: 14px; }
            .totals { background: #f8fafc; padding: 20px; border-radius: 12px; text-align: right; margin-top: 20px; }
            .total-bdt { font-size: 24px; font-weight: 900; color: #2563eb; }
            .footer { margin-top: 50px; text-align: center; font-size: 11px; color: #94a3b8; border-top: 1px solid #f1f5f9; padding-top: 20px; }
          </style>
        </head>
        <body>
          <div class="header">
            <div class="brand"><h1>MEDIFLOW</h1><p>Dhaka, Bangladesh</p></div>
            <div style="text-align:right"><h3>OFFICIAL BILL</h3><p>#${invId}</p><p>${date}</p></div>
          </div>
          <table>
            <thead><tr><th>Item Description</th><th>Price (USD)</th><th>Qty</th><th>Subtotal</th></tr></thead>
            <tbody>
              ${currentCart.map(i => `<tr><td><b>${i.name}</b></td><td>$${i.price.toFixed(2)}</td><td>${i.qty}</td><td>$${(i.price*i.qty).toFixed(2)}</td></tr>`).join('')}
            </tbody>
          </table>
          <div class="totals">
            <p style="margin:0; color:#64748b;">Subtotal: $${totalUSD.toFixed(2)} USD</p>
            <div class="total-bdt">Grand Total: ৳${totalBDT.toLocaleString()} BDT</div>
            <p style="font-size:10px; color:#94a3b8; margin-top:5px;">Fixed Rate: 1 USD = ${BDT_RATE} BDT</p>
          </div>
          <div class="footer"><p>Thank you for choosing MediFlow Pharma. Stay Healthy!</p></div>
        </body>
      </html>
    `;
    printWindow.document.write(invoiceHTML);
    printWindow.document.close();
    setTimeout(() => { printWindow.print(); }, 500);
  };

  // --- 2. MODAL: ADD NEW MEDICINE ---
  const triggerAddMedicineModal = () => {
    Swal.fire({
      title: 'New Product Entry',
      html: `
        <div style="text-align:left;">
          <label style="font-size:11px; font-weight:bold; color:#64748b;">MEDICINE NAME</label>
          <input id="swal-name" class="swal2-input" placeholder="e.g. Napa 500mg">
          <div style="display:flex; gap:10px; margin-top:10px;">
            <div style="flex:1">
              <label style="font-size:11px; font-weight:bold; color:#64748b;">PRICE ($)</label>
              <input id="swal-price" type="number" class="swal2-input" placeholder="0.00">
            </div>
            <div style="flex:1">
              <label style="font-size:11px; font-weight:bold; color:#64748b;">INITIAL STOCK</label>
              <input id="swal-stock" type="number" class="swal2-input" placeholder="0">
            </div>
          </div>
        </div>
      `,
      confirmButtonText: 'Save Product',
      confirmButtonColor: '#2563eb',
      showCancelButton: true,
      preConfirm: () => {
        const name = document.getElementById('swal-name').value;
        const price = parseFloat(document.getElementById('swal-price').value);
        const stock = parseInt(document.getElementById('swal-stock').value);
        if (!name || isNaN(price) || isNaN(stock)) return Swal.showValidationMessage('Please fill all fields');
        return { name, price, stock, id: Date.now(), category: 'General' };
      }
    }).then((result) => {
      if (result.isConfirmed) {
        setMedicines(prev => [result.value, ...prev]);
        Toast.fire({ icon: 'success', title: 'Medicine Added Successfully' });
      }
    });
  };

  // --- 3. MODAL: UPDATE STOCK ---
  const triggerUpdateStockModal = (medicine) => {
    Swal.fire({
      title: 'Update Stock Level',
      text: `Adjusting quantity for ${medicine.name}`,
      input: 'number',
      inputValue: medicine.stock,
      showCancelButton: true,
      confirmButtonText: 'Update Inventory',
      confirmButtonColor: '#2563eb',
      inputValidator: (value) => {
        if (!value || value < 0) return 'Enter a valid quantity';
      }
    }).then((result) => {
      if (result.isConfirmed) {
        setMedicines(prev => prev.map(m => 
          m.id === medicine.id ? { ...m, stock: parseInt(result.value) } : m
        ));
        Toast.fire({ icon: 'success', title: 'Stock Refreshed' });
      }
    });
  };

  // --- 4. CHECKOUT LOGIC ---
  const handleCheckout = () => {
    if (cart.length === 0) return;
    const totalUSD = cart.reduce((s, i) => s + (i.price * i.qty), 0);

    Swal.fire({
      title: 'Confirm Sale?',
      html: `<p>Total Amount: <b>৳${(totalUSD * BDT_RATE).toLocaleString()}</b></p>`,
      icon: 'info',
      showCancelButton: true,
      confirmButtonColor: '#10b981',
      confirmButtonText: 'Print Invoice & Pay'
    }).then((res) => {
      if (res.isConfirmed) {
        Swal.fire({ title: 'Processing...', didOpen: () => Swal.showLoading(), timer: 800, showConfirmButton: false }).then(() => {
          generateInvoice(cart);
          setSalesHistory(prev => [{ id: Date.now(), total: totalUSD, date: new Date().toLocaleString(), itemsCount: cart.length }, ...prev]);
          setCart([]);
          Toast.fire({ icon: 'success', title: 'Transaction Recorded' });
        });
      }
    });
  };

  // --- 5. CART HELPERS ---
  const addToCart = (med) => {
    if (med.stock <= 0) return;
    setMedicines(prev => prev.map(m => m.id === med.id ? { ...m, stock: m.stock - 1 } : m));
    setCart(prev => {
      const exists = prev.find(i => i.id === med.id);
      if (exists) return prev.map(i => i.id === med.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...med, qty: 1 }];
    });
  };

  const removeFromCart = (item) => {
    setMedicines(prev => prev.map(m => m.id === item.id ? { ...m, stock: m.stock + 1 } : m));
    setCart(prev => item.qty > 1 ? prev.map(i => i.id === item.id ? { ...i, qty: i.qty - 1 } : i) : prev.filter(i => i.id !== item.id));
  };

  if (!isAuthenticated) return <Login onLoginSuccess={() => setIsAuthenticated(true)} />;

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 md:px-10 font-sans">
      <header className="max-w-7xl mx-auto mb-8 flex justify-between items-center">
        <h1 className="text-4xl font-black text-gray-900 tracking-tight italic">MEDIFLOW<span className="text-blue-600">.</span></h1>
        <button onClick={() => setIsAuthenticated(false)} className="px-5 py-2.5 bg-white border border-gray-200 text-gray-500 rounded-2xl font-bold hover:text-red-500 transition-all text-sm">Logout</button>
      </header>
      
      <main className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">
        <Inventory 
          medicines={medicines} 
          onAddToCart={addToCart} 
          onTriggerAdd={triggerAddMedicineModal} 
          onUpdateStock={triggerUpdateStockModal}
          onDelete={(id) => setMedicines(prev => prev.filter(m => m.id !== id))} 
        />
        <div className="flex flex-col gap-8">
          <Cart cart={cart} onCheckout={handleCheckout} onRemoveOne={removeFromCart} bdtRate={BDT_RATE} />
          <Dashboard sales={salesHistory} bdtRate={BDT_RATE} onReset={() => setSalesHistory([])} />
        </div>
      </main>
    </div>
  );
}