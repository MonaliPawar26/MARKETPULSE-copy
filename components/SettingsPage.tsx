import React, { useState } from 'react';
import { User } from '../types';
import Button from './Button';
import Input from './Input';
import { Save, Bell, User as UserIcon } from 'lucide-react';

interface SettingsPageProps {
  user: User;
}

const SettingsPage: React.FC<SettingsPageProps> = ({ user }) => {
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    company: user.companyName,
    udyamId: user.udyamId || ''
  });
  
  const [notifications, setNotifications] = useState({
    email: true,
    sms: false,
    regulatory: true,
    demand: true
  });

  const handleSave = () => {
    alert('Settings saved successfully!');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn">
        <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900">Settings & Preferences</h2>
            <p className="text-slate-500">Manage your account details and notification settings.</p>
        </div>

        {/* Profile Section */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <div className="flex items-center gap-2 mb-6 pb-4 border-b border-slate-50">
                <UserIcon className="h-5 w-5 text-primary" />
                <h3 className="font-bold text-lg text-slate-900">Profile Information</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input 
                    label="Full Name" 
                    value={formData.name} 
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
                <Input 
                    label="Email Address" 
                    value={formData.email} 
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
                <Input 
                    label="Company Name" 
                    value={formData.company} 
                    onChange={(e) => setFormData({...formData, company: e.target.value})}
                />
                <Input 
                    label="Udyam Registration ID" 
                    value={formData.udyamId} 
                    onChange={(e) => setFormData({...formData, udyamId: e.target.value})}
                />
            </div>
        </div>

        {/* Notifications Section */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <div className="flex items-center gap-2 mb-6 pb-4 border-b border-slate-50">
                <Bell className="h-5 w-5 text-primary" />
                <h3 className="font-bold text-lg text-slate-900">Notification Preferences</h3>
            </div>

            <div className="space-y-4">
                <div className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-lg transition-colors">
                    <div>
                        <h4 className="font-medium text-slate-900">Email Alerts</h4>
                        <p className="text-sm text-slate-500">Receive daily summaries and high priority alerts.</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" checked={notifications.email} onChange={() => setNotifications({...notifications, email: !notifications.email})} className="sr-only peer" />
                        <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/30 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                </div>

                <div className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-lg transition-colors">
                    <div>
                        <h4 className="font-medium text-slate-900">SMS Notifications</h4>
                        <p className="text-sm text-slate-500">Get instant SMS for critical market shifts.</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" checked={notifications.sms} onChange={() => setNotifications({...notifications, sms: !notifications.sms})} className="sr-only peer" />
                        <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/30 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                </div>
            </div>
        </div>

        <div className="flex justify-end pt-4">
            <Button onClick={handleSave} className="flex items-center gap-2">
                <Save className="h-4 w-4" />
                Save Changes
            </Button>
        </div>
    </div>
  );
};

export default SettingsPage;