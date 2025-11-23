
import React, { useState } from 'react';
import { Database, Search, Filter, Download, ExternalLink, Users, TrendingUp, ShieldCheck, ArrowLeft, Building2, Factory } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie, Legend, LineChart, Line } from 'recharts';
import Button from './Button';

const MSMEDataPage: React.FC = () => {
  const [selectedSector, setSelectedSector] = useState<any | null>(null);

  // Mock data for MSME sector
  const msmeData = [
    { id: 1, sector: 'Textiles & Apparel', units: '12,500', growth: '+5.2%', schemes: '3 Active', risk: 'Low' },
    { id: 2, sector: 'Agro Processing', units: '8,200', growth: '+3.1%', schemes: '2 Active', risk: 'Medium' },
    { id: 3, sector: 'Handicrafts', units: '5,150', growth: '-1.2%', schemes: '4 Active', risk: 'High' },
    { id: 4, sector: 'Leather Goods', units: '3,800', growth: '+2.4%', schemes: '1 Active', risk: 'Medium' },
    { id: 5, sector: 'Auto Components', units: '4,200', growth: '+6.8%', schemes: '5 Active', risk: 'Low' },
    { id: 6, sector: 'Electronics', units: '2,900', growth: '+12.5%', schemes: '6 Active', risk: 'Low' },
    { id: 7, sector: 'Food Products', units: '6,400', growth: '+4.5%', schemes: '3 Active', risk: 'Low' },
    { id: 8, sector: 'Chemicals', units: '3,100', growth: '-0.5%', schemes: '2 Active', risk: 'High' },
  ];

  // Calculate stats
  const totalUnits = msmeData.reduce((acc, item) => acc + parseInt(item.units.replace(/,/g, '')), 0);
  const avgGrowth = (msmeData.reduce((acc, item) => acc + parseFloat(item.growth.replace('%', '')), 0) / msmeData.length).toFixed(1);
  const totalSchemes = msmeData.reduce((acc, item) => acc + parseInt(item.schemes.split(' ')[0]), 0);

  // Prepare chart data
  const chartData = msmeData.map(item => ({
    name: item.sector,
    units: parseInt(item.units.replace(/,/g, '')),
    growth: parseFloat(item.growth.replace('%', ''))
  }));

  const pieData = chartData.map(item => ({
    name: item.name,
    value: item.units
  }));

  const COLORS = ['#7c3aed', '#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#ec4899'];

  // Mock detail data generator
  const getSectorDetails = (sector: any) => {
    return {
      ...sector,
      history: [
        { year: '2019', value: 100, label: '2019' },
        { year: '2020', value: 90, label: '2020' },
        { year: '2021', value: 115, label: '2021' },
        { year: '2022', value: 130, label: '2022' },
        { year: '2023', value: 155, label: '2023' },
        { year: '2024', value: 170, label: '2024 (Proj)' },
      ],
      players: [
        { name: 'Apex Industries', location: 'Mumbai, MH', turnover: '₹45 Cr', rating: 'A+' },
        { name: 'Global Exports Ltd', location: 'Surat, GJ', turnover: '₹32 Cr', rating: 'A' },
        { name: 'Sunrise Manufacturing', location: 'Pune, MH', turnover: '₹28 Cr', rating: 'B+' },
        { name: 'Zenith Corp', location: 'Bangalore, KA', turnover: '₹15 Cr', rating: 'B' },
        { name: 'Local Co-op Group', location: 'Nagpur, MH', turnover: '₹8 Cr', rating: 'B+' },
      ]
    };
  };

  if (selectedSector) {
    const details = getSectorDetails(selectedSector);
    
    return (
      <div className="space-y-6 animate-fadeIn pb-8">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={() => setSelectedSector(null)} className="flex items-center gap-2 pl-0 hover:bg-transparent hover:text-primary">
             <ArrowLeft className="h-5 w-5" /> Back to Overview
          </Button>
        </div>

        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-2">{details.sector}</h2>
            <div className="flex flex-wrap gap-3">
              <span className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-sm font-medium border border-slate-200">
                 Market Share: {((parseInt(details.units.replace(',', '')) / totalUnits) * 100).toFixed(1)}%
              </span>
              <span className={`px-3 py-1 rounded-full text-sm font-medium border ${
                  details.risk === 'Low' ? 'bg-green-50 text-green-700 border-green-100' :
                  details.risk === 'Medium' ? 'bg-amber-50 text-amber-700 border-amber-100' :
                  'bg-red-50 text-red-700 border-red-100'
                }`}>
                  Risk Profile: {details.risk}
              </span>
            </div>
          </div>
          <div className="flex gap-3">
             <Button variant="outline" className="flex items-center gap-2">
               <Download className="h-4 w-4" /> Sector Report
             </Button>
             <Button className="flex items-center gap-2">
               <ShieldCheck className="h-4 w-4" /> Check Compliance
             </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Historical Trends Chart */}
          <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
             <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-bold text-lg text-slate-900">Historical Growth Trend</h3>
                  <p className="text-sm text-slate-500">5-year performance index (Base 2019=100)</p>
                </div>
                <div className="p-2 bg-violet-50 rounded-lg">
                   <TrendingUp className="h-5 w-5 text-primary" />
                </div>
             </div>
             <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                   <LineChart data={details.history} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="label" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dy={10} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                      <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                      <Line type="monotone" dataKey="value" stroke="#7c3aed" strokeWidth={3} dot={{ r: 6, fill: '#7c3aed', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 8 }} />
                   </LineChart>
                </ResponsiveContainer>
             </div>
          </div>

          {/* Quick Stats */}
          <div className="space-y-6">
             <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                <h3 className="font-bold text-slate-900 mb-4">Sector Key Metrics</h3>
                <div className="space-y-4">
                   <div className="flex justify-between items-center pb-3 border-b border-slate-50">
                      <span className="text-slate-500 text-sm">Active Units</span>
                      <span className="font-semibold text-slate-900">{details.units}</span>
                   </div>
                   <div className="flex justify-between items-center pb-3 border-b border-slate-50">
                      <span className="text-slate-500 text-sm">YoY Growth</span>
                      <span className={`font-semibold ${details.growth.includes('+') ? 'text-green-600' : 'text-red-600'}`}>{details.growth}</span>
                   </div>
                   <div className="flex justify-between items-center pb-3 border-b border-slate-50">
                      <span className="text-slate-500 text-sm">Open Schemes</span>
                      <span className="font-semibold text-blue-600">{details.schemes}</span>
                   </div>
                   <div className="flex justify-between items-center">
                      <span className="text-slate-500 text-sm">Avg Turnover</span>
                      <span className="font-semibold text-slate-900">₹45 Lakhs</span>
                   </div>
                </div>
             </div>

             <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 text-white">
                <h3 className="font-bold mb-2 flex items-center gap-2"><Factory className="h-5 w-5" /> Opportunity Alert</h3>
                <p className="text-blue-100 text-sm mb-4">
                  New export cluster approved for {details.sector} in Tier-2 cities. High potential for capacity expansion.
                </p>
                <button className="w-full py-2 bg-white/20 hover:bg-white/30 rounded-lg text-sm font-medium transition-colors backdrop-blur-sm">
                  View Opportunity Details
                </button>
             </div>
          </div>
        </div>

        {/* Key Players Table */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
           <div className="p-6 border-b border-slate-100 flex items-center gap-3">
              <Building2 className="h-5 w-5 text-slate-400" />
              <h3 className="font-bold text-lg text-slate-900">Key Players & Leaders</h3>
           </div>
           <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                 <thead className="bg-slate-50 text-slate-600 font-medium">
                    <tr>
                       <th className="px-6 py-4">Company Name</th>
                       <th className="px-6 py-4">Location</th>
                       <th className="px-6 py-4">Annual Turnover</th>
                       <th className="px-6 py-4">Credit Rating</th>
                       <th className="px-6 py-4 text-right">Action</th>
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-slate-100">
                    {details.players.map((player: any, idx: number) => (
                       <tr key={idx} className="hover:bg-slate-50 transition-colors">
                          <td className="px-6 py-4 font-medium text-slate-900">{player.name}</td>
                          <td className="px-6 py-4 text-slate-600">{player.location}</td>
                          <td className="px-6 py-4 text-slate-900 font-mono">{player.turnover}</td>
                          <td className="px-6 py-4">
                             <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded font-bold">{player.rating}</span>
                          </td>
                          <td className="px-6 py-4 text-right">
                             <button className="text-primary hover:text-violet-700 text-xs font-medium">Track</button>
                          </td>
                       </tr>
                    ))}
                 </tbody>
              </table>
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fadeIn pb-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">MSME Sector Intelligence</h2>
          <p className="text-slate-500">Comprehensive database of sector performance, government schemes, and risk indicators.</p>
        </div>
        <div className="flex gap-2">
           <Button variant="outline" className="flex items-center gap-2">
             <Download className="h-4 w-4" /> Export Report
           </Button>
        </div>
      </div>

      {/* Key Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
           <div className="p-3 bg-blue-50 rounded-xl text-blue-600">
              <Users className="h-6 w-6" />
           </div>
           <div>
              <p className="text-sm text-slate-500 font-medium">Total Registered Units</p>
              <h3 className="text-2xl font-bold text-slate-900">{totalUnits.toLocaleString()}</h3>
              <p className="text-xs text-green-600 font-medium flex items-center mt-1">
                 <TrendingUp className="h-3 w-3 mr-1" /> +12% vs last month
              </p>
           </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
           <div className="p-3 bg-violet-50 rounded-xl text-violet-600">
              <TrendingUp className="h-6 w-6" />
           </div>
           <div>
              <p className="text-sm text-slate-500 font-medium">Avg Sector Growth</p>
              <h3 className="text-2xl font-bold text-slate-900">{avgGrowth}%</h3>
              <p className="text-xs text-slate-400 font-medium mt-1">
                 Across monitored sectors
              </p>
           </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
           <div className="p-3 bg-emerald-50 rounded-xl text-emerald-600">
              <ShieldCheck className="h-6 w-6" />
           </div>
           <div>
              <p className="text-sm text-slate-500 font-medium">Active Govt Schemes</p>
              <h3 className="text-2xl font-bold text-slate-900">{totalSchemes}</h3>
              <p className="text-xs text-slate-400 font-medium mt-1">
                 Available for application
              </p>
           </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart Section */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
           <h3 className="font-bold text-lg text-slate-900 mb-6">Unit Distribution by Sector</h3>
           <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={chartData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis 
                      dataKey="name" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: '#64748b', fontSize: 11 }} 
                      interval={0}
                      height={40}
                      tickFormatter={(value) => value.split(' ')[0]} // Truncate for better fit
                    />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: '#64748b', fontSize: 11 }}
                    />
                    <Tooltip 
                      cursor={{ fill: '#f8fafc' }}
                      contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    />
                    <Bar dataKey="units" fill="#7c3aed" radius={[4, 4, 0, 0]} barSize={40}>
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.growth > 0 ? '#7c3aed' : '#94a3b8'} />
                      ))}
                    </Bar>
                 </BarChart>
              </ResponsiveContainer>
           </div>
        </div>

        {/* Pie Chart Section */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
           <h3 className="font-bold text-lg text-slate-900 mb-6">Market Share by Sector</h3>
           <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                 <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                    <Legend 
                      layout="vertical" 
                      verticalAlign="middle" 
                      align="right"
                      wrapperStyle={{ fontSize: '12px', color: '#475569' }}
                    />
                 </PieChart>
              </ResponsiveContainer>
           </div>
        </div>
      </div>

      {/* Existing Table Section */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row gap-4 justify-between items-center bg-slate-50/50">
           <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search by sector or HSN..." 
                className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
           </div>
           <Button variant="ghost" className="flex items-center gap-2 text-slate-600">
             <Filter className="h-4 w-4" /> Filter Views
           </Button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600 font-medium border-b border-slate-100">
              <tr>
                <th className="px-6 py-4">Sector Category</th>
                <th className="px-6 py-4">Registered Units</th>
                <th className="px-6 py-4">YoY Growth</th>
                <th className="px-6 py-4">Govt Schemes</th>
                <th className="px-6 py-4">Risk Profile</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {msmeData.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="font-medium text-slate-900 block">{item.sector}</span>
                  </td>
                  <td className="px-6 py-4 text-slate-600">{item.units}</td>
                  <td className={`px-6 py-4 font-medium ${item.growth.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                    {item.growth}
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full text-xs font-medium border border-blue-100">
                      {item.schemes}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${
                      item.risk === 'Low' ? 'bg-green-50 text-green-700 border-green-100' :
                      item.risk === 'Medium' ? 'bg-amber-50 text-amber-700 border-amber-100' :
                      'bg-red-50 text-red-700 border-red-100'
                    }`}>
                      {item.risk}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button 
                      onClick={() => setSelectedSector(item)}
                      className="text-primary hover:text-violet-700 font-medium text-xs flex items-center gap-1 ml-auto"
                    >
                      Details <ExternalLink className="h-3 w-3" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-slate-100 flex items-center justify-between">
          <span className="text-xs text-slate-500">Showing {msmeData.length} of 42 major sectors</span>
          <div className="flex gap-1">
             <button className="px-3 py-1 text-xs border border-slate-200 rounded hover:bg-slate-50 disabled:opacity-50" disabled>Previous</button>
             <button className="px-3 py-1 text-xs border border-slate-200 rounded hover:bg-slate-50">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MSMEDataPage;
