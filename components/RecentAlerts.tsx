import React, { useState, useEffect } from 'react';
import { AlertType, MarketAlert } from '../types';
import { 
  AlertTriangle, 
  TrendingUp, 
  Scale, 
  Zap, 
  Filter, 
  X, 
  Share2, 
  ChevronDown, 
  ChevronUp, 
  MapPin, 
  Briefcase, 
  RefreshCw, 
  Settings,
  ExternalLink,
  Search,
  Radio
} from 'lucide-react';

const initialAlerts: MarketAlert[] = [
  {
    id: '1',
    title: 'Surge in Eco-Friendly Textile Demand',
    description: 'Analysis of Google Trends indicates a 45% increase in searches for "organic cotton" in your region.',
    type: AlertType.DEMAND,
    severity: 'high',
    timestamp: '2 hours ago',
    source: 'Search Trends API',
    hsnCode: '5208',
    industry: 'Textiles',
    location: 'Maharashtra'
  },
  {
    id: '2',
    title: 'New GST Compliance Update',
    description: 'Govt notification regarding HSN code mandatory reporting for turnover > 5Cr.',
    type: AlertType.REGULATORY,
    severity: 'medium',
    timestamp: '5 hours ago',
    source: 'Official Gazette',
    industry: 'General',
    location: 'National'
  },
  {
    id: '3',
    title: 'Cotton Yarn Price Dip',
    description: 'Raw material costs projected to drop by 12% next week due to surplus harvest reports.',
    type: AlertType.SUPPLY,
    severity: 'medium',
    timestamp: '1 day ago',
    source: 'Market News Feed',
    industry: 'Textiles',
    location: 'Gujarat'
  },
  {
    id: '4',
    title: 'Export Subsidy Opportunity',
    description: 'New government scheme announced for small textile exporters to EU markets.',
    type: AlertType.OPPORTUNITY,
    severity: 'high',
    timestamp: '2 days ago',
    source: 'Ministry of MSME',
    industry: 'Export',
    location: 'National'
  }
];

const RecentAlerts: React.FC = () => {
  const [alerts, setAlerts] = useState<MarketAlert[]>(initialAlerts);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  
  // Filters state
  const [filterType, setFilterType] = useState<string>('ALL');
  const [filterSeverity, setFilterSeverity] = useState<string>('ALL');
  const [industryFilter, setIndustryFilter] = useState<string>('');
  const [locationFilter, setLocationFilter] = useState<string>('');
  const [keywordFilter, setKeywordFilter] = useState<string>('');
  
  // Preferences
  const [priorityType, setPriorityType] = useState<string>('NONE');
  const [showFilters, setShowFilters] = useState(false);
  
  // Real-time state
  const [isLive, setIsLive] = useState(false);

  // Real-time update simulation
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isLive) {
      interval = setInterval(() => {
        // Generate alert that matches current filters to ensure user sees live data
        const industries = ['Textiles', 'Agriculture', 'Auto Components', 'Electronics'];
        const locations = ['Maharashtra', 'Gujarat', 'Delhi', 'Karnataka', 'National'];
        
        const targetIndustry = industryFilter && industryFilter.length > 2 
          ? industryFilter 
          : industries[Math.floor(Math.random() * industries.length)];
          
        const targetLocation = locationFilter && locationFilter.length > 2 
          ? locationFilter 
          : locations[Math.floor(Math.random() * locations.length)];
        
        const type = [AlertType.DEMAND, AlertType.SUPPLY, AlertType.OPPORTUNITY, AlertType.REGULATORY][Math.floor(Math.random() * 4)];

        // Dynamic Title based on filters
        const title = keywordFilter 
          ? `Live: ${keywordFilter} Alert`
          : `Live: ${targetIndustry} Market Update`;

        const newAlert: MarketAlert = {
          id: Date.now().toString(),
          title: title,
          description: `Real-time AI signals indicate a change in ${type.toLowerCase()} patterns in ${targetLocation}. ${keywordFilter ? `Relevance to "${keywordFilter}" detected.` : ''}`,
          type: type,
          severity: Math.random() > 0.5 ? 'high' : 'medium',
          timestamp: 'Just now',
          source: 'Live Sentinel AI',
          industry: targetIndustry,
          location: targetLocation
        };
        
        // Prepend new alert to the list (appears at top)
        setAlerts(prev => [newAlert, ...prev].slice(0, 50)); // Keep last 50
      }, 5000); // New alert every 5 seconds
    }
    return () => clearInterval(interval);
  }, [isLive, industryFilter, locationFilter, keywordFilter]);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const handleShare = (alert: MarketAlert, e: React.MouseEvent) => {
    e.stopPropagation();
    const shareData = {
      title: alert.title,
      text: `${alert.title}: ${alert.description}`,
      url: window.location.href,
    };
    if (navigator.share) {
      navigator.share(shareData).catch(console.error);
    } else {
      window.alert("Sharing is not supported on this browser context. Copied to clipboard!");
    }
  };

  const getIcon = (type: AlertType) => {
    switch (type) {
      case AlertType.DEMAND: return <TrendingUp className="h-5 w-5 text-green-500" />;
      case AlertType.SUPPLY: return <Scale className="h-5 w-5 text-blue-500" />;
      case AlertType.REGULATORY: return <AlertTriangle className="h-5 w-5 text-amber-500" />;
      case AlertType.OPPORTUNITY: return <Zap className="h-5 w-5 text-purple-500" />;
      default: return <AlertTriangle className="h-5 w-5 text-gray-500" />;
    }
  };

  const getBgColor = (type: AlertType) => {
    switch (type) {
      case AlertType.DEMAND: return 'bg-green-50';
      case AlertType.SUPPLY: return 'bg-blue-50';
      case AlertType.REGULATORY: return 'bg-amber-50';
      case AlertType.OPPORTUNITY: return 'bg-purple-50';
      default: return 'bg-gray-50';
    }
  };

  const filteredAlerts = alerts
    .filter(alert => {
      const matchesType = filterType === 'ALL' || alert.type === filterType;
      const matchesSeverity = filterSeverity === 'ALL' || alert.severity === filterSeverity;
      const matchesIndustry = industryFilter === '' || (alert.industry?.toLowerCase().includes(industryFilter.toLowerCase()) ?? true);
      const matchesLocation = locationFilter === '' || (alert.location?.toLowerCase().includes(locationFilter.toLowerCase()) ?? true);
      const matchesKeyword = keywordFilter === '' || 
        (alert.title.toLowerCase().includes(keywordFilter.toLowerCase()) || 
         alert.description.toLowerCase().includes(keywordFilter.toLowerCase()));

      return matchesType && matchesSeverity && matchesIndustry && matchesLocation && matchesKeyword;
    })
    .sort((a, b) => {
      // Priority sorting
      if (priorityType !== 'NONE') {
        if (a.type === priorityType && b.type !== priorityType) return -1;
        if (a.type !== priorityType && b.type === priorityType) return 1;
      }
      return 0; // Default order (Chronological because new alerts are prepended)
    });

  return (
    <div className="space-y-4">
      {/* Header Actions */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
        <button 
          onClick={() => setShowFilters(!showFilters)}
          className={`text-xs flex items-center gap-1 px-3 py-1.5 rounded-lg border transition-colors ${showFilters ? 'bg-primary text-white border-primary' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}`}
        >
          <Settings className="h-3 w-3" />
          Configure Feed
        </button>
        
        <button 
          onClick={() => setIsLive(!isLive)}
          className={`text-xs flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-all ${isLive ? 'bg-red-50 text-red-700 border-red-200 shadow-sm ring-1 ring-red-200' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}`}
        >
          {isLive && (
             <span className="relative flex h-2 w-2">
               <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
               <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
             </span>
          )}
          <RefreshCw className={`h-3 w-3 ${isLive ? 'animate-spin' : ''}`} />
          <span className="font-medium">{isLive ? 'Live Updates On' : 'Go Live'}</span>
        </button>
      </div>

      {/* Advanced Filters & Settings Panel */}
      {showFilters && (
        <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 animate-fadeIn space-y-4">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-sm font-semibold text-slate-800">Customize Your Intelligence Feed</h4>
            <button onClick={() => setShowFilters(false)} className="text-slate-400 hover:text-slate-600"><X className="h-4 w-4" /></button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Basic Filters */}
            <div className="space-y-2">
              <label className="text-xs font-medium text-slate-500">Alert Type</label>
              <select 
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="ALL">All Types</option>
                <option value={AlertType.DEMAND}>Demand</option>
                <option value={AlertType.SUPPLY}>Supply</option>
                <option value={AlertType.REGULATORY}>Regulatory</option>
                <option value={AlertType.OPPORTUNITY}>Opportunity</option>
              </select>
            </div>

            <div className="space-y-2">
               <label className="text-xs font-medium text-slate-500">Min Severity</label>
               <select 
                value={filterSeverity}
                onChange={(e) => setFilterSeverity(e.target.value)}
                className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="ALL">All Severities</option>
                <option value="high">High Only</option>
                <option value="medium">Medium & High</option>
              </select>
            </div>

            {/* Market Focus */}
            <div className="space-y-2">
              <label className="text-xs font-medium text-slate-500 flex items-center gap-1">
                <Briefcase className="h-3 w-3" /> Industry Focus
              </label>
              <input 
                type="text" 
                placeholder="e.g. Textiles, Agriculture"
                value={industryFilter}
                onChange={(e) => setIndustryFilter(e.target.value)}
                className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-medium text-slate-500 flex items-center gap-1">
                <MapPin className="h-3 w-3" /> Specific Location
              </label>
               <input 
                type="text" 
                placeholder="e.g. Mumbai, Surat"
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            {/* Keyword Filter */}
            <div className="space-y-2 md:col-span-2">
               <label className="text-xs font-medium text-slate-500 flex items-center gap-1">
                 <Search className="h-3 w-3" /> Custom Keywords
               </label>
               <input 
                 type="text" 
                 placeholder="e.g. Organic Cotton, GST, Export Subsidy"
                 value={keywordFilter}
                 onChange={(e) => setKeywordFilter(e.target.value)}
                 className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-primary"
               />
            </div>

            {/* Prioritization */}
            <div className="space-y-2 md:col-span-2">
               <label className="text-xs font-medium text-slate-500">Prioritize at Top</label>
               <div className="flex flex-wrap gap-2">
                  {Object.values(AlertType).map(type => (
                    <button
                      key={type}
                      onClick={() => setPriorityType(priorityType === type ? 'NONE' : type)}
                      className={`text-xs px-3 py-1.5 rounded-full border flex items-center gap-1 transition-colors ${
                        priorityType === type 
                          ? 'bg-primary/10 border-primary text-primary font-medium' 
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {priorityType === type && <Radio className="h-3 w-3" />}
                      {type}
                    </button>
                  ))}
               </div>
            </div>
          </div>
          
          <div className="flex justify-end pt-2 border-t border-slate-200">
             <button 
                onClick={() => {
                   setFilterType('ALL');
                   setFilterSeverity('ALL');
                   setIndustryFilter('');
                   setLocationFilter('');
                   setKeywordFilter('');
                   setPriorityType('NONE');
                }}
                className="text-xs text-red-500 hover:text-red-700 font-medium"
             >
                Reset All Filters
             </button>
          </div>
        </div>
      )}

      {/* Alert List */}
      <div className="space-y-3">
        {filteredAlerts.length === 0 ? (
          <div className="text-center py-8 bg-slate-50 rounded-xl border border-dashed border-slate-200">
             <Filter className="h-8 w-8 text-slate-300 mx-auto mb-2" />
             <p className="text-slate-500 text-sm">No alerts match your current filters.</p>
             <button 
               onClick={() => setShowFilters(true)}
               className="text-primary text-xs font-medium mt-1 hover:underline"
             >
               Adjust filters
             </button>
          </div>
        ) : (
          filteredAlerts.map((alert, index) => (
            <div 
              key={alert.id} 
              className={`rounded-xl border transition-all duration-300 bg-white cursor-pointer animate-fadeIn ${
                expandedId === alert.id ? 'ring-2 ring-primary/20 border-primary shadow-md' : 'border-slate-100 hover:shadow-md'
              }`}
              onClick={() => toggleExpand(alert.id)}
            >
              <div className="p-4 flex gap-4">
                <div className={`flex-shrink-0 w-10 h-10 rounded-full ${getBgColor(alert.type)} flex items-center justify-center`}>
                    {getIcon(alert.type)}
                </div>
                <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="font-semibold text-slate-800 text-sm pr-4 truncate">{alert.title}</h4>
                      <span className={`flex-shrink-0 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                          alert.severity === 'high' ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-600'
                      }`}>
                          {alert.severity}
                      </span>
                    </div>
                    
                    <p className={`text-sm text-slate-600 ${expandedId === alert.id ? '' : 'line-clamp-1'}`}>
                      {alert.description}
                    </p>

                    {/* Metadata Row */}
                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 mt-2">
                       <span className={`flex items-center gap-1 ${alert.timestamp === 'Just now' ? 'text-green-600 font-medium' : ''}`}>
                         <RefreshCw className="h-3 w-3" /> {alert.timestamp}
                       </span>
                       <span>•</span>
                       <span>{alert.source}</span>
                       {(alert.industry || alert.location) && (
                         <>
                           <span>•</span>
                           <span className="flex items-center gap-1 text-slate-500">
                              {alert.industry && <span className="bg-slate-50 px-1.5 py-0.5 rounded border border-slate-100">{alert.industry}</span>}
                              {alert.location && <span className="bg-slate-50 px-1.5 py-0.5 rounded border border-slate-100">{alert.location}</span>}
                           </span>
                         </>
                       )}
                    </div>

                    {/* Expanded Content */}
                    {expandedId === alert.id && (
                      <div className="mt-4 pt-3 border-t border-slate-100 animate-fadeIn">
                         <div className="bg-violet-50/50 p-3 rounded-lg mb-3">
                            <h5 className="text-xs font-bold text-primary mb-1 flex items-center gap-1">
                               <Zap className="h-3 w-3" /> AI Insight
                            </h5>
                            <p className="text-xs text-slate-700 leading-relaxed">
                               This trend is showing a strong correlation with recent export policy changes. 
                               Recommended action: Review your inventory levels for {alert.hsnCode || 'relevant categories'}.
                            </p>
                         </div>
                         
                         <div className="flex items-center justify-between mt-3">
                            <button className="text-xs font-medium text-blue-600 hover:text-blue-800 flex items-center gap-1">
                               View Full Report <ExternalLink className="h-3 w-3" />
                            </button>
                            <button 
                              onClick={(e) => handleShare(alert, e)}
                              className="text-xs font-medium text-slate-500 hover:text-slate-800 flex items-center gap-1 px-3 py-1.5 rounded-md hover:bg-slate-100 transition-colors"
                            >
                               <Share2 className="h-3 w-3" /> Share
                            </button>
                         </div>
                      </div>
                    )}
                </div>
                <div className="flex-shrink-0 pt-1">
                   {expandedId === alert.id ? <ChevronUp className="h-4 w-4 text-slate-400" /> : <ChevronDown className="h-4 w-4 text-slate-400" />}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default RecentAlerts;