import { TrendingUp, History, FileSpreadsheet, RotateCcw } from 'lucide-react';

export default function Dashboard({ sales, onExport, onReset }) {
  const totalRevenue = sales.reduce((sum, s) => sum + s.total, 0);
  const todayStr = new Date().toLocaleDateString();
  const todaysRevenue = sales
    .filter(s => new Date(s.id).toLocaleDateString() === todayStr)
    .reduce((sum, s) => sum + s.total, 0);

  return (
    <div className="w-full md:w-96 bg-gray-900 text-white p-6 rounded-3xl shadow-2xl border border-gray-800">
      <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-blue-400">
        <TrendingUp size={20} /> Business Insights
      </h2>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-gray-800 p-4 rounded-2xl border border-gray-700">
          <p className="text-gray-400 text-[10px] uppercase font-black tracking-widest mb-1">Lifetime</p>
          <p className="text-xl font-black text-green-400">${totalRevenue.toFixed(2)}</p>
        </div>
        <div className="bg-gray-800 p-4 rounded-2xl border border-gray-700">
          <p className="text-gray-400 text-[10px] uppercase font-black tracking-widest mb-1">Today</p>
          <p className="text-xl font-black text-blue-400">${todaysRevenue.toFixed(2)}</p>
        </div>
      </div>

      {sales.length > 0 && (
        <button 
          onClick={onExport}
          className="w-full mb-6 bg-blue-600/10 text-blue-400 border border-blue-600/30 py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-600 hover:text-white transition-all"
        >
          <FileSpreadsheet size={18} /> Export Sales (CSV)
        </button>
      )}

      <div className="space-y-4">
        <h3 className="text-[10px] font-black text-gray-500 uppercase flex items-center gap-2 border-b border-gray-800 pb-2 tracking-[0.2em]">
          <History size={14} /> Recent Sales
        </h3>
        <div className="space-y-3 max-h-40 overflow-y-auto pr-1 no-scrollbar mb-6">
          {sales.length === 0 ? (
            <p className="text-gray-600 text-xs text-center py-4 italic">No transactions recorded</p>
          ) : (
            sales.slice(0, 5).map(sale => (
              <div key={sale.id} className="flex justify-between items-center bg-gray-800/30 p-2 rounded-lg">
                <span className="text-sm font-bold text-gray-200">${sale.total.toFixed(2)}</span>
                <span className="text-[10px] text-gray-500">{sale.date.split(',')[1]}</span>
              </div>
            ))
          )}
        </div>
      </div>

      {/* RESET ACTION */}
      {sales.length > 0 && (
        <button 
          onClick={onReset}
          className="w-full pt-4 border-t border-gray-800 text-[10px] text-gray-600 hover:text-red-400 font-black uppercase tracking-[0.3em] transition-colors flex items-center justify-center gap-2"
        >
          <RotateCcw size={12} /> Reset All Insights
        </button>
      )}
    </div>
  );
}