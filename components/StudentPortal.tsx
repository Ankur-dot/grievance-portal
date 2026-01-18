
import React, { useState } from 'react';
import { Grievance, GrievanceCategory, PriorityLevel, GrievanceStatus } from '../types';
import { classifyGrievance } from '../services/geminiService';
import { storageService } from '../services/storageService';
import { CATEGORY_COLORS, PRIORITY_COLORS, STATUS_COLORS } from '../constants';

interface StudentPortalProps {
  grievances: Grievance[];
  onNewGrievance: (g: Grievance) => void;
  studentId: string;
}

const StudentPortal: React.FC<StudentPortalProps> = ({ grievances, onNewGrievance, studentId }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [prediction, setPrediction] = useState<any>(null);

  const studentGrievances = grievances.filter(g => g.studentId === studentId);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description) return;

    setIsSubmitting(true);
    
    // Simulate real-time NLP classification
    const analysis = await classifyGrievance(title, description);
    
    const newGrievance: Grievance = {
      id: `GR-${Math.floor(Math.random() * 900) + 100}`,
      title,
      description,
      category: analysis.category,
      priority: analysis.priority,
      status: GrievanceStatus.PENDING,
      createdAt: new Date().toISOString(),
      studentName: 'Alex Johnson', // Hardcoded for prototype
      studentId: studentId,
      updates: []
    };

    setPrediction(analysis);
    storageService.saveGrievance(newGrievance);
    onNewGrievance(newGrievance);
    
    // Reset form after a brief delay showing prediction
    setTimeout(() => {
      setTitle('');
      setDescription('');
      setPrediction(null);
      setIsSubmitting(false);
    }, 3000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Submit Form */}
      <div className="lg:col-span-1">
        <div className="bg-white rounded-xl shadow-sm border p-6 sticky top-8">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            Submit Grievance
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
              <input 
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Brief summary of the issue"
                className="w-full bg-white text-gray-900 border-gray-300 rounded-lg shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border placeholder:text-gray-400"
                required
                disabled={isSubmitting}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Detailed Description</label>
              <textarea 
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe your concern in detail..."
                className="w-full bg-white text-gray-900 border-gray-300 rounded-lg shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border placeholder:text-gray-400"
                required
                disabled={isSubmitting}
              ></textarea>
            </div>
            
            <button 
              type="submit"
              disabled={isSubmitting}
              className={`w-full py-2 px-4 rounded-lg font-medium text-white transition-all ${
                isSubmitting ? 'bg-gray-400' : 'bg-indigo-600 hover:bg-indigo-700'
              }`}
            >
              {isSubmitting ? 'Analyzing Grievance...' : 'Submit Grievance'}
            </button>

            {prediction && (
              <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg animate-pulse">
                <p className="text-sm font-semibold text-green-800 mb-1">✨ AI Classification Engine Result:</p>
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className={`${CATEGORY_COLORS[prediction.category as GrievanceCategory]} px-2 py-0.5 rounded`}>{prediction.category}</span>
                  <span className={`${PRIORITY_COLORS[prediction.priority as PriorityLevel]} px-2 py-0.5 rounded border`}>{prediction.priority} Priority</span>
                </div>
                <p className="text-xs text-green-600 mt-2 italic">"{prediction.reasoning}"</p>
              </div>
            )}
          </form>
          
          <div className="mt-8 p-4 bg-blue-50 rounded-lg">
            <h3 className="text-sm font-bold text-blue-800 mb-2">How it works?</h3>
            <ul className="text-xs text-blue-700 space-y-2">
              <li className="flex items-start gap-2">
                <span className="bg-blue-200 rounded-full w-4 h-4 flex items-center justify-center flex-shrink-0">1</span>
                Input your complaint text.
              </li>
              <li className="flex items-start gap-2">
                <span className="bg-blue-200 rounded-full w-4 h-4 flex items-center justify-center flex-shrink-0">2</span>
                Our NLP engine (Transformer-based) classifies it by department.
              </li>
              <li className="flex items-start gap-2">
                <span className="bg-blue-200 rounded-full w-4 h-4 flex items-center justify-center flex-shrink-0">3</span>
                Priority is assigned based on sentiment and urgency detection.
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Grievance Tracking List */}
      <div className="lg:col-span-2 space-y-4">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
          </svg>
          Your Tracking History
        </h2>
        
        {studentGrievances.length === 0 ? (
          <div className="bg-white border rounded-xl p-12 text-center">
            <div className="bg-gray-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
              </svg>
            </div>
            <p className="text-gray-500 font-medium">No grievances submitted yet.</p>
          </div>
        ) : (
          studentGrievances.map((g) => (
            <div key={g.id} className="bg-white rounded-xl shadow-sm border p-6 hover:shadow-md transition-shadow">
              <div className="flex flex-wrap justify-between items-start mb-3 gap-2">
                <h3 className="text-lg font-bold text-gray-900">{g.title}</h3>
                <span className={`text-xs font-bold px-2 py-1 rounded-full ${STATUS_COLORS[g.status]}`}>
                  {g.status}
                </span>
              </div>
              <p className="text-gray-600 text-sm line-clamp-2 mb-4">{g.description}</p>
              
              <div className="flex items-center justify-between text-xs pt-4 border-t">
                <div className="flex gap-2">
                  <span className={`${CATEGORY_COLORS[g.category]} px-2 py-0.5 rounded`}>{g.category}</span>
                  <span className={`${PRIORITY_COLORS[g.priority]} px-2 py-0.5 rounded border`}>{g.priority}</span>
                </div>
                <span className="text-gray-400">Submitted: {new Date(g.createdAt).toLocaleDateString()}</span>
              </div>
              
              {/* Simple Visual Stepper */}
              <div className="mt-4 flex items-center gap-2">
                <div className={`h-1.5 rounded-full flex-1 ${g.status === GrievanceStatus.PENDING || g.status === GrievanceStatus.UNDER_REVIEW || g.status === GrievanceStatus.RESOLVED ? 'bg-indigo-600' : 'bg-gray-200'}`}></div>
                <div className={`h-1.5 rounded-full flex-1 ${g.status === GrievanceStatus.UNDER_REVIEW || g.status === GrievanceStatus.RESOLVED ? 'bg-indigo-600' : 'bg-gray-200'}`}></div>
                <div className={`h-1.5 rounded-full flex-1 ${g.status === GrievanceStatus.RESOLVED ? 'bg-indigo-600' : 'bg-gray-200'}`}></div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default StudentPortal;
