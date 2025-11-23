import React, { useState } from 'react';
import Button from './Button';
import { Search, Package, AlertCircle, TrendingUp } from 'lucide-react';

const HSNLookup: React.FC = () => {
  const [hsnCode, setHsnCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hsnCode.trim()) return;

    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      // Mock result logic
      setResult({
        code: hsnCode,
        description: 'Woven fabrics of cotton, containing 85% or more by weight of cotton, weighing not more than 200 g/m2',
        gstRate: '5%',
        compliance: 'Mandatory e-invoicing for B2B export',
        trends: [
            { type: 'demand', text: 'High demand in European markets', trend: 'up' },
            { type: 'price', text: 'Raw cotton prices stabilizing', trend: 'stable' }
        ]
      });
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div>
            <h3 className="font-bold text-lg text-slate-900">HSN Code Inspector</h3>
            <p className="text-sm text-slate-500">Instant market & regulatory data by HSN.</p>
        </div>
        <div className="p-2 bg-violet-50 rounded-lg">
            <Package className="h-6 w-6 text-primary" />
        </div>
      </div>

      <form onSubmit={handleSearch} className="flex gap-3 mb-6">
        <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input 
                type="text" 
                placeholder="Enter HSN (e.g., 5208)"
                value={hsnCode}
                onChange={(e) => setHsnCode(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
        </div>
        <Button type="submit" disabled={loading}>
            {loading ? 'Scanning...' : 'Analyze'}
        </Button>
      </form>

      {result && (
        <div className="bg-slate-50 rounded-xl p-4 animate-fadeIn border border-slate-100">
            <div className="flex items-start justify-between mb-3">
                <h4 className="font-mono font-bold text-lg text-slate-800">{result.code}</h4>
                <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full font-bold">GST: {result.gstRate}</span>
            </div>
            <p className="text-sm text-slate-600 mb-4">{result.description}</p>
            
            <div className="space-y-3">
                <div className="flex gap-3 items-start p-3 bg-white rounded-lg border border-slate-100">
                    <AlertCircle className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
                    <div>
                        <span className="text-xs font-bold text-slate-500 uppercase">Compliance</span>
                        <p className="text-sm text-slate-800">{result.compliance}</p>
                    </div>
                </div>
                <div className="flex gap-3 items-start p-3 bg-white rounded-lg border border-slate-100">
                    <TrendingUp className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                        <span className="text-xs font-bold text-slate-500 uppercase">Market Trend</span>
                        <p className="text-sm text-slate-800">{result.trends[0].text}</p>
                    </div>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default HSNLookup;