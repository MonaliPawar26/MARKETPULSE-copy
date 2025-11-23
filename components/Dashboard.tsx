import React, { useState } from 'react';
import { User } from '../types';
import { 
  Bell, 
  Menu, 
  LogOut, 
  Search, 
  LayoutDashboard, 
  TrendingUp, 
  BookOpen, 
  Settings,
  Languages,
  CheckCircle2,
  BrainCircuit,
  Database,
  X
} from 'lucide-react';
import TrendChart from './TrendChart';
import RecentAlerts from './RecentAlerts';
import SettingsPage from './SettingsPage';
import HSNLookup from './HSNLookup';
import MSMEDataPage from './MSMEDataPage';
import ReportsPage from './ReportsPage';
import Button from './Button';

interface DashboardProps {
  user: User;
  onLogout: () => void;
}

type ViewState = 'overview' | 'settings' | 'trends' | 'reports' | 'msme-data' | 'alerts';

const Dashboard: React.FC<DashboardProps> = ({ user, onLogout }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [language, setLanguage] = useState('English');
  const [currentView, setCurrentView] = useState<ViewState>('overview');

  const stats = [
    { label: 'Active Trends', value: '12', trend: '+4 this week', color: 'text-green-600' },
    { label: 'Market Sentiment', value: 'Bullish', trend: 'High confidence', color: 'text-primary' },
    { label: 'Competitor Moves', value: '3', trend: 'Detected today', color: 'text-amber-600' },
  ];

  const handleNavClick = (view: ViewState) => {
    setCurrentView(view);
    setSidebarOpen(false); // Close sidebar on mobile on selection
  };

  const NavItem = ({ view, icon: Icon, label, badge }: { view: ViewState, icon: any, label: string, badge?: string }) => (
    <button 
      onClick={() => handleNavClick(view)}
      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg font-medium transition-colors ${
        currentView === view 
          ? 'text-primary bg-violet-50' 
          : 'text-slate-600 hover:bg-slate-50'
      }`}
    >
      <Icon className="h-5 w-5" />
      {label}
      {badge && (
        <span className="ml-auto bg-red-100 text-red-600 text-xs font-bold px-2 py-0.5 rounded-full">{badge}</span>
      )}
    </button>
  );

  return (
    <div className="flex min-h-screen bg-slate-50">
      
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 lg:hidden" 
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-30 w-64 bg-white border-r border-slate-200 transform transition-transform duration-200 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="h-full flex flex-col">
          <div className="h-16 flex items-center px-6 border-b border-slate-100">
            <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center mr-3">
              <BrainCircuit className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
              MarketPulse
            </span>
            <button 
              className="ml-auto lg:hidden"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="h-6 w-6 text-slate-500" />
            </button>
          </div>

          <nav className="flex-1 p-4 space-y-1">
            <NavItem view="overview" icon={LayoutDashboard} label="Overview" />
            <NavItem view="trends" icon={TrendingUp} label="Market Trends" />
            <NavItem view="msme-data" icon={Database} label="MSME Data" />
            <button 
              onClick={() => handleNavClick('alerts')}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg font-medium transition-colors ${
                currentView === 'alerts' 
                  ? 'text-primary bg-violet-50' 
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Bell className="h-5 w-5" />
              Alerts
              <span className="ml-auto bg-red-100 text-red-600 text-xs font-bold px-2 py-0.5 rounded-full">3</span>
            </button>
            <NavItem view="reports" icon={BookOpen} label="Reports" />
          </nav>

          <div className="p-4 border-t border-slate-100">
             <div className="bg-slate-50 rounded-xl p-4 mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                  <span className="text-xs font-semibold text-slate-700">Udyam Verified</span>
                </div>
                <p className="text-xs text-slate-500 break-words font-mono">
                  {user.udyamId || 'UDYAM-MH-00-0000000'}
                </p>
             </div>
            <NavItem view="settings" icon={Settings} label="Settings" />
            <button 
              onClick={onLogout}
              className="w-full flex items-center gap-3 px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg font-medium transition-colors mt-1"
            >
              <LogOut className="h-5 w-5" />
              Sign Out
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-8">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 hover:bg-slate-100 rounded-lg"
            >
              <Menu className="h-6 w-6 text-slate-600" />
            </button>
            <div className="relative hidden md:block w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input 
                type="text"
                placeholder="Search trends, HSN codes, or policies..."
                className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm font-medium text-slate-600 bg-slate-100 px-3 py-1.5 rounded-full cursor-pointer hover:bg-slate-200 transition-colors">
              <Languages className="h-4 w-4" />
              <select 
                className="bg-transparent border-none focus:ring-0 text-slate-700 cursor-pointer text-sm"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
              >
                <option>English</option>
                <option>Hindi (हिंदी)</option>
                <option>Marathi (मराठी)</option>
              </select>
            </div>
            <div className="h-8 w-8 rounded-full bg-primary text-white flex items-center justify-center font-bold">
              {user.name.charAt(0)}
            </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-8">
          {currentView === 'settings' ? (
            <SettingsPage user={user} />
          ) : currentView === 'msme-data' ? (
            <MSMEDataPage />
          ) : currentView === 'trends' ? (
            <div className="max-w-7xl mx-auto space-y-6 animate-fadeIn">
               <h2 className="text-2xl font-bold text-slate-900">Market Trends Analysis</h2>
               <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm h-[500px]">
                  <TrendChart />
               </div>
            </div>
          ) : currentView === 'reports' ? (
            <ReportsPage />
          ) : currentView === 'alerts' ? (
            <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn">
               <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">Notifications & Alerts</h2>
                    <p className="text-slate-500">Real-time updates on market shifts, regulations, and opportunities.</p>
                  </div>
                  <Button variant="outline">Mark All Read</Button>
               </div>
               <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                  <RecentAlerts />
               </div>
            </div>
          ) : (
            <div className="max-w-7xl mx-auto space-y-8 animate-fadeIn">
              
              {/* Welcome Section */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold text-slate-900">
                    Welcome back, {user.name.split(' ')[0]} 👋
                  </h1>
                  <p className="text-slate-500">
                    Here's what's happening in the {user.companyName.split(' ')[1] || 'Market'} sector today.
                  </p>
                </div>
                <Button onClick={() => alert("Generating instant report...")} className="shadow-lg shadow-primary/20">
                  Generate Report
                </Button>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {stats.map((stat, index) => (
                  <div key={index} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                    <p className="text-slate-500 text-sm font-medium mb-2">{stat.label}</p>
                    <div className="flex items-baseline gap-2">
                      <h3 className="text-3xl font-bold text-slate-900">{stat.value}</h3>
                      <span className={`text-sm font-medium ${stat.color}`}>{stat.trend}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Column */}
                <div className="lg:col-span-2 space-y-8">
                  {/* HSN Lookup Tool */}
                  <HSNLookup />

                  {/* Chart */}
                  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h3 className="font-bold text-lg text-slate-900">Demand vs Supply Forecast</h3>
                        <p className="text-sm text-slate-500">Real-time prediction based on 45+ data sources</p>
                      </div>
                    </div>
                    <TrendChart />
                  </div>

                  {/* Explainable AI Insight */}
                  <div className="bg-gradient-to-br from-violet-600 to-indigo-700 rounded-2xl p-6 text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-16 -mt-16 pointer-events-none"></div>
                    <div className="relative z-10">
                      <div className="flex items-center gap-2 mb-3">
                        <BrainCircuit className="h-5 w-5" />
                        <span className="font-semibold tracking-wide text-sm uppercase opacity-90">AI Insight • Explainable</span>
                      </div>
                      <h3 className="text-xl font-bold mb-2">Why is "Eco-Cotton" trending?</h3>
                      <p className="text-indigo-100 mb-4 leading-relaxed">
                        Our system detected a <span className="font-bold text-white">45% increase</span> in search volume combined with a new government subsidy announcement for sustainable textiles (Policy ID: #GST-ECO-24). 
                      </p>
                      <div className="bg-white/10 rounded-lg p-3 text-sm backdrop-blur-sm">
                        <p><span className="font-semibold text-indigo-200">Source:</span> PIB India, Google Trends, Twitter Sentiment Analysis.</p>
                        <p className="mt-1"><span className="font-semibold text-indigo-200">Confidence:</span> 92% (High)</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column - Alerts */}
                <div className="space-y-6">
                  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm h-full">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="font-bold text-lg text-slate-900">Live Intelligence</h3>
                      <button 
                        onClick={() => setCurrentView('alerts')}
                        className="text-primary text-sm font-medium hover:underline"
                      >
                        View All
                      </button>
                    </div>
                    <RecentAlerts />
                    
                    <div className="mt-6 pt-6 border-t border-slate-100">
                      <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Suggested Actions</h4>
                      <div className="space-y-2">
                          <button className="w-full text-left px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 rounded-lg border border-transparent hover:border-slate-100 transition-all flex items-center justify-between">
                            Check Supplier Rates
                            <span className="text-xs bg-slate-100 px-2 py-1 rounded">Action</span>
                          </button>
                          <button className="w-full text-left px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 rounded-lg border border-transparent hover:border-slate-100 transition-all flex items-center justify-between">
                            Download Compliance Form
                            <span className="text-xs bg-slate-100 px-2 py-1 rounded">PDF</span>
                          </button>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;