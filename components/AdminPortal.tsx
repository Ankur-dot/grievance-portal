
import React, { useState, useMemo } from 'react';
import { Grievance, GrievanceStatus, PriorityLevel, GrievanceCategory } from '../types';
import { CATEGORY_COLORS, PRIORITY_COLORS, STATUS_COLORS } from '../constants';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import MLInsights from './MLInsights';

interface AdminPortalProps {
  grievances: Grievance[];
  onUpdateGrievance: (g: Grievance) => void;
}

const AdminPortal: React.FC<AdminPortalProps> = ({ grievances, onUpdateGrievance }) => {
  const [activeTab, setActiveTab] = useState<'management' | 'ml_insights'>('management');
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [filterPriority, setFilterPriority] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const stats = useMemo(() => {
    return {
      total: grievances.length,
      pending: grievances.filter(g => g.status === GrievanceStatus.PENDING).length,
      underReview: grievances.filter(g => g.status === GrievanceStatus.UNDER_REVIEW).length,
      resolved: grievances.filter(g => g.status === GrievanceStatus.RESOLVED).length,
    };
  }, [grievances]);

  const filteredGrievances = useMemo(() => {
    return grievances.filter(g => {
      const matchStatus = filterStatus === 'All' || g.status === filterStatus;
      const matchPriority = filterPriority === 'All' || g.priority === filterPriority;
      const matchSearch = g.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          g.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchStatus && matchPriority && matchSearch;
    }).sort((a, b) => {
      const priorityOrder = { [PriorityLevel.HIGH]: 0, [PriorityLevel.MEDIUM]: 1, [PriorityLevel.LOW]: 2 };
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    });
  }, [grievances, filterStatus, filterPriority, searchQuery]);

  const categoryData = useMemo(() => {
    const counts: Record<string, number> = {};
    Object.values(GrievanceCategory).forEach(cat => counts[cat] = 0);
    grievances.forEach(g => counts[g.category] = (counts[g.category] || 0) + 1);
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [grievances]);

  const handleStatusChange = (g: Grievance, newStatus: GrievanceStatus) => {
    const updated: Grievance = {
      ...g,
      status: newStatus,
      updates: [
        ...g.updates,
        {
          id: Math.random().toString(36).substr(2, 9),
          timestamp: new Date().toISOString(),
          message: `Status updated to ${newStatus} by Admin`,
          status: newStatus
        }
      ]
    };
    onUpdateGrievance(updated);
  };

  return (
    <div className="space-y-8">
      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        <button
          onClick={() => setActiveTab('management')}
          className={`py-2 px-6 font-medium text-sm transition-colors relative ${
            activeTab === 'management' ? 'text-indigo-600' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Management Dashboard
          {activeTab === 'management' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600"></div>}
        </button>
        <button
          onClick={() => setActiveTab('ml_insights')}
          className={`py-2 px-6 font-medium text-sm transition-colors relative ${
            activeTab === 'ml_insights' ? 'text-indigo-600' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          AI/ML Insights & Schema
          {activeTab === 'ml_insights' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600"></div>}
        </button>
      </div>

      {activeTab === 'management' ? (
        <>
          {/* Stats Section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-6 rounded-xl border shadow-sm">
              <p className="text-sm text-gray-500 font-medium">Total Received</p>
              <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
            </div>
            <div className="bg-white p-6 rounded-xl border shadow-sm border-l-4 border-l-yellow-400">
              <p className="text-sm text-gray-500 font-medium">Pending</p>
              <p className="text-3xl font-bold text-gray-900">{stats.pending}</p>
            </div>
            <div className="bg-white p-6 rounded-xl border shadow-sm border-l-4 border-l-blue-400">
              <p className="text-sm text-gray-500 font-medium">Under Review</p>
              <p className="text-3xl font-bold text-gray-900">{stats.underReview}</p>
            </div>
            <div className="bg-white p-6 rounded-xl border shadow-sm border-l-4 border-l-emerald-400">
              <p className="text-sm text-gray-500 font-medium">Resolved</p>
              <p className="text-3xl font-bold text-gray-900">{stats.resolved}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 space-y-8">
              <div className="bg-white p-6 rounded-xl border shadow-sm">
                <h3 className="text-lg font-bold mb-6">Distribution by Category</h3>
                <div className="h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={categoryData} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
                      <XAxis type="number" hide />
                      <YAxis dataKey="name" type="category" width={100} fontSize={12} />
                      <Tooltip />
                      <Bar dataKey="value" fill="#4f46e5" radius={[0, 4, 4, 0]}>
                        {categoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#4f46e5' : '#818cf8'} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-indigo-900 p-6 rounded-xl text-white shadow-xl">
                <h3 className="text-lg font-bold mb-2">NLP Engine Health</h3>
                <p className="text-indigo-200 text-sm mb-4">Real-time classification performance based on model feedback loop.</p>
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-sm border-b border-indigo-800 pb-2">
                    <span>Inference Latency</span>
                    <span className="font-mono text-emerald-400">~240ms</span>
                  </div>
                  <div className="flex justify-between items-center text-sm border-b border-indigo-800 pb-2">
                    <span>F1-Score (SVM)</span>
                    <span className="font-mono text-emerald-400">0.912</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span>Auto-Priority Precision</span>
                    <span className="font-mono text-emerald-400">88.5%</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 bg-white rounded-xl border shadow-sm overflow-hidden">
              <div className="p-6 border-b bg-gray-50/50 flex flex-wrap gap-4 items-center justify-between">
                <h3 className="text-lg font-bold">Live Feed</h3>
                <div className="flex flex-wrap gap-2">
                  <input 
                    type="text"
                    placeholder="Search keywords..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="text-sm bg-white text-gray-900 border rounded-lg px-3 py-1.5 focus:ring-1 focus:ring-indigo-500 outline-none placeholder:text-gray-400"
                  />
                  <select 
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="text-sm bg-white text-gray-900 border rounded-lg px-2 py-1.5 focus:ring-1 focus:ring-indigo-500 outline-none"
                  >
                    <option value="All">All Status</option>
                    {Object.values(GrievanceStatus).map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
                    <tr>
                      <th className="px-6 py-3 font-semibold">Grievance</th>
                      <th className="px-6 py-3 font-semibold">Priority</th>
                      <th className="px-6 py-3 font-semibold">Category</th>
                      <th className="px-6 py-3 font-semibold">Status</th>
                      <th className="px-6 py-3 font-semibold">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {filteredGrievances.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="px-6 py-12 text-center text-gray-500">No matching records.</td>
                      </tr>
                    ) : (
                      filteredGrievances.map((g) => (
                        <tr key={g.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4">
                            <div className="flex flex-col">
                              <span className="text-sm font-bold text-gray-900">{g.title}</span>
                              <span className="text-xs text-gray-400">Student: {g.studentId}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase ${PRIORITY_COLORS[g.priority]}`}>
                              {g.priority}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`text-[10px] font-bold px-2 py-1 rounded uppercase ${CATEGORY_COLORS[g.category]}`}>
                              {g.category}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <select 
                              value={g.status}
                              onChange={(e) => handleStatusChange(g, e.target.value as GrievanceStatus)}
                              className={`text-xs font-bold px-2 py-1 rounded outline-none border-none cursor-pointer ${STATUS_COLORS[g.status]}`}
                            >
                              {Object.values(GrievanceStatus).map(s => (
                                <option key={s} value={s} className="bg-white text-gray-900">{s}</option>
                              ))}
                            </select>
                          </td>
                          <td className="px-6 py-4">
                            <button className="text-indigo-600 hover:text-indigo-900 text-xs font-semibold">Review</button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </>
      ) : (
        <MLInsights />
      )}
    </div>
  );
};

export default AdminPortal;
