import React, { useState, useEffect } from 'react';
import { Briefcase, Users, FileText, MessageSquare, CheckCircle, XCircle } from 'lucide-react';

export default function InchargeDashboard() {
  const [activeTab, setActiveTab] = useState('reports');
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [report, setReport] = useState({ totalJobs: 0, totalApplications: 0, totalPlacedStudents: 0 });
  const [feedbacks, setFeedbacks] = useState([]);
  const [jobForm, setJobForm] = useState({ companyName: '', role: '', eligibilityCriteria: '', packageOffered: '', minCgpa: '' });
  const [feedbackForm, setFeedbackForm] = useState({ interviewId: '', comments: '', rating: 5 });

  useEffect(() => { fetchData(); }, [activeTab]);

  const fetchData = async () => {
    try {
      if (activeTab === 'reports') {
        const res = await fetch('http://localhost:8085/api/incharge/reports');
        if(res.ok) setReport(await res.json());
      } else if (activeTab === 'jobs') {
        const res = await fetch('http://localhost:8085/api/incharge/jobs');
        if(res.ok) setJobs(await res.json());
      } else if (activeTab === 'applications') {
        const res = await fetch('http://localhost:8085/api/incharge/applications');
        if(res.ok) setApplications(await res.json());
      } else if (activeTab === 'feedback') {
        const res = await fetch('http://localhost:8085/api/incharge/feedback');
        if(res.ok) setFeedbacks(await res.json());
      }
    } catch (err) { console.error("Failed to fetch data", err); }
  };

  const handlePostJob = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:8085/api/incharge/jobs', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(jobForm) });
      if (res.ok) { alert('Job posted successfully!'); setJobForm({ companyName: '', role: '', eligibilityCriteria: '', packageOffered: '', minCgpa: '' }); fetchData(); }
    } catch (err) { console.error(err); }
  };

  const handleDeleteJob = async (jobId: number) => {
    if(!window.confirm('Delete this job and all its applications?')) return;
    try {
      const res = await fetch(`http://localhost:8085/api/incharge/jobs/${jobId}`, { method: 'DELETE' });
      if (res.ok) { alert('Job deleted!'); fetchData(); }
    } catch (err) { console.error(err); }
  };

  const handleUpdateStatus = async (appId: number, status: string) => {
    try {
      const res = await fetch(`http://localhost:8085/api/incharge/applications/${appId}/status?status=${status}`, { method: 'PUT' });
      if (res.ok) fetchData();
    } catch (err) { console.error(err); }
  };

  const handlePostFeedback = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:8085/api/incharge/feedback', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(feedbackForm) });
      if (res.ok) { alert('Feedback submitted!'); fetchData(); setFeedbackForm({ interviewId: '', comments: '', rating: 5 }); }
    } catch (err) { console.error(err); }
  };

  return (
    <div className="min-h-screen pt-20 px-4 sm:px-6 lg:px-8" style={{ background: 'linear-gradient(180deg, #eff6ff 0%, #f0f4ff 50%, #fff1f2 100%)' }}>
      <div className="max-w-7xl mx-auto space-y-6 animate-fade-in-up">
        
        <header className="flex flex-col sm:flex-row justify-between items-center bg-white/80 backdrop-blur-xl p-6 rounded-3xl shadow-lg border border-blue-100 gap-4">
          <div className="animate-slide-left">
            <h1 className="text-3xl font-extrabold gradient-text">🏢 Incharge Dashboard</h1>
            <p className="text-blue-400 mt-1 text-sm">Manage placements, opportunities, and feedback</p>
          </div>
          <div className="flex gap-2 animate-slide-right">
             {['reports', 'jobs', 'applications', 'feedback'].map(tab => (
               <button 
                 key={tab}
                 onClick={() => setActiveTab(tab)}
                 className={`tab-btn px-4 py-2 rounded-xl font-medium transition-all duration-300 ${activeTab === tab ? 'bg-blue-600 text-white shadow-lg scale-105 active' : 'bg-blue-50 text-gray-600 hover:bg-blue-100 hover:scale-102'}`}
               >
                 {tab.charAt(0).toUpperCase() + tab.slice(1)}
               </button>
             ))}
          </div>
        </header>

        {/* Reports Tab */}
        {activeTab === 'reports' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             <div className="card-animated bg-white/80 backdrop-blur-sm p-6 rounded-3xl shadow-md border border-blue-100 flex items-center gap-4 animate-fade-in-up stagger-1">
               <div className="p-4 bg-blue-50 text-blue-600 rounded-2xl animate-float"><Briefcase className="w-8 h-8" /></div>
               <div>
                 <p className="text-blue-400 font-medium text-sm">Total Jobs</p>
                 <h2 className="text-4xl font-extrabold gradient-text">{report.totalJobs}</h2>
               </div>
             </div>
             <div className="card-animated bg-white/80 backdrop-blur-sm p-6 rounded-3xl shadow-md border border-green-100 flex items-center gap-4 animate-fade-in-up stagger-2">
               <div className="p-4 bg-green-50 text-green-600 rounded-2xl animate-float" style={{ animationDelay: '0.5s' }}><Users className="w-8 h-8" /></div>
               <div>
                 <p className="text-green-500 font-medium text-sm">Applications</p>
                 <h2 className="text-4xl font-extrabold text-green-700">{report.totalApplications}</h2>
               </div>
             </div>
             <div className="card-animated bg-white/80 backdrop-blur-sm p-6 rounded-3xl shadow-md border border-pink-100 flex items-center gap-4 animate-fade-in-up stagger-3">
               <div className="p-4 bg-pink-50 text-pink-600 rounded-2xl animate-float" style={{ animationDelay: '1s' }}><CheckCircle className="w-8 h-8" /></div>
               <div>
                 <p className="text-pink-500 font-medium text-sm">Placed Students</p>
                 <h2 className="text-4xl font-extrabold text-pink-700">{report.totalPlacedStudents}</h2>
               </div>
             </div>
          </div>
        )}

        {/* Jobs Tab */}
        {activeTab === 'jobs' && (
          <div className="bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-lg border border-blue-100 animate-fade-in-up">
            <h2 className="text-2xl font-bold gradient-text mb-6">📝 Post a New Opportunity</h2>
            <form onSubmit={handlePostJob} className="space-y-4 max-w-2xl">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
                <input required type="text" className="w-full px-4 py-2.5 border border-blue-100 rounded-xl outline-none bg-blue-50/30 hover:bg-blue-50/60 transition-all" 
                  value={jobForm.companyName} onChange={e => setJobForm({...jobForm, companyName: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                <input required type="text" className="w-full px-4 py-2.5 border border-blue-100 rounded-xl outline-none bg-blue-50/30 hover:bg-blue-50/60 transition-all" 
                  value={jobForm.role} onChange={e => setJobForm({...jobForm, role: e.target.value})} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Eligibility</label>
                  <input required type="text" placeholder="e.g. B.Tech CS only" className="w-full px-4 py-2.5 border border-blue-100 rounded-xl outline-none bg-blue-50/30 hover:bg-blue-50/60 transition-all" 
                    value={jobForm.eligibilityCriteria} onChange={e => setJobForm({...jobForm, eligibilityCriteria: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Package (LPA)</label>
                  <input required type="number" step="0.1" className="w-full px-4 py-2.5 border border-blue-100 rounded-xl outline-none bg-blue-50/30 hover:bg-blue-50/60 transition-all" 
                    value={jobForm.packageOffered} onChange={e => setJobForm({...jobForm, packageOffered: e.target.value})} />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Min CGPA</label>
                  <input required type="number" step="0.1" min="0" max="10" className="w-full px-4 py-2.5 border border-blue-100 rounded-xl outline-none bg-blue-50/30 hover:bg-blue-50/60 transition-all" 
                    value={jobForm.minCgpa} onChange={e => setJobForm({...jobForm, minCgpa: e.target.value})} />
                </div>
              </div>
              <button type="submit" className="btn-animated w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-2xl shadow-lg mt-6">
                 Broadcast Opportunity 🚀
              </button>
            </form>

            <div className="mt-12">
              <h2 className="text-xl font-bold gradient-text mb-6">Existing Opportunities</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {jobs.map((job: any, i) => (
                  <div key={job.jobID} className={`card-animated p-5 border border-blue-100 rounded-2xl flex flex-col justify-between bg-blue-50/30 animate-fade-in-up stagger-${(i % 5) + 1}`}>
                    <div className="mb-4">
                      <h3 className="font-bold text-gray-900 text-lg mb-1">{job.companyName}</h3>
                      <p className="text-sm text-blue-500 mb-2">Role: {job.role}</p>
                      <div className="flex gap-2 flex-wrap text-xs font-semibold mt-2">
                        <span className="bg-green-50 text-green-700 px-2 py-1 rounded-lg border border-green-200">💰 {job.packageOffered} LPA</span>
                        <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded-lg border border-blue-200">{job.eligibilityCriteria}</span>
                        <span className="bg-pink-50 text-pink-700 px-2 py-1 rounded-lg border border-pink-200">CGPA ≥ {job.minCgpa}</span>
                      </div>
                    </div>
                    <button onClick={() => handleDeleteJob(job.jobID)} className="btn-animated self-end px-4 py-2 text-red-600 hover:bg-red-500 hover:text-white rounded-xl border border-red-200 font-medium text-sm">
                       🗑 Delete
                    </button>
                  </div>
                ))}
                {jobs.length === 0 && <p className="text-gray-400 col-span-2 text-center py-8">No jobs posted yet.</p>}
              </div>
            </div>
          </div>
        )}

        {/* Applications Tab */}
        {activeTab === 'applications' && (
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-lg border border-blue-100 overflow-hidden animate-fade-in-up">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-blue-50/80 border-b border-blue-100 text-blue-600 text-sm">
                  <th className="p-4 font-semibold">Student Info</th>
                  <th className="p-4 font-semibold">Job Title</th>
                  <th className="p-4 font-semibold">CGPA/Dept</th>
                  <th className="p-4 font-semibold">Status</th>
                  <th className="p-4 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {applications.map((app: any) => (
                  <tr key={app.applicationID} className="border-b border-blue-50 transition-all duration-200">
                    <td className="p-4">
                      <p className="font-semibold text-gray-900">{app.studentName}</p>
                      <p className="text-sm text-blue-400">{app.studentEmail}</p>
                    </td>
                    <td className="p-4 text-gray-700 font-medium">{app.jobCompanyName} - {app.jobRole}</td>
                    <td className="p-4">
                      {app.studentCgpa && <span className="text-gray-900 font-bold bg-blue-50 px-2 py-1 rounded-lg text-sm">{app.studentCgpa}</span>}
                      {app.studentBranch && <span className="text-blue-500 text-sm ml-2">{app.studentBranch}</span>}
                    </td>
                    <td className="p-4">
                      <span className={`status-badge px-3 py-1 rounded-full text-xs font-bold ${
                        app.status === 'ACCEPTED' ? 'bg-green-100 text-green-700 border border-green-200' :
                        app.status === 'REJECTED' ? 'bg-red-100 text-red-700 border border-red-200' :
                        'bg-yellow-100 text-yellow-700 border border-yellow-200'
                      }`}>
                        {app.status}
                      </span>
                    </td>
                    <td className="p-4 flex gap-2">
                       {app.resumeId && (
                         <a href={`http://localhost:8085/api/documents/${app.resumeId}`} target="_blank" rel="noreferrer" className="btn-animated p-2 text-blue-600 bg-blue-50 rounded-xl border border-blue-200 text-xs font-bold">
                           📄 Resume
                         </a>
                       )}
                       <button onClick={() => handleUpdateStatus(app.applicationID, 'SHORTLISTED')} className="btn-animated p-2 text-purple-600 hover:bg-purple-50 rounded-xl border border-purple-200" title="Shortlist">
                         <FileText className="w-5 h-5"/>
                       </button>
                       <button onClick={() => handleUpdateStatus(app.applicationID, 'ACCEPTED')} className="btn-animated p-2 text-green-600 hover:bg-green-50 rounded-xl border border-green-200" title="Accept">
                         <CheckCircle className="w-5 h-5"/>
                       </button>
                       <button onClick={() => handleUpdateStatus(app.applicationID, 'REJECTED')} className="btn-animated p-2 text-red-600 hover:bg-red-50 rounded-xl border border-red-200" title="Reject">
                         <XCircle className="w-5 h-5"/>
                       </button>
                    </td>
                  </tr>
                ))}
                {applications.length === 0 && (
                  <tr><td colSpan={5} className="p-12 text-center text-gray-400">No applications found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Feedback Tab */}
        {activeTab === 'feedback' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in-up">
            <div className="bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-lg border border-blue-100 animate-slide-left">
              <h2 className="text-2xl font-bold gradient-text mb-6">💬 Provide Feedback</h2>
              <form onSubmit={handlePostFeedback} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Interview ID</label>
                  <input required type="number" className="w-full px-4 py-2.5 border border-blue-100 rounded-xl outline-none bg-blue-50/30 hover:bg-blue-50/60 transition-all" 
                    value={feedbackForm.interviewId} onChange={e => setFeedbackForm({...feedbackForm, interviewId: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Comments</label>
                  <textarea required placeholder="Write actionable feedback..." className="w-full px-4 py-2.5 border border-blue-100 rounded-xl outline-none bg-blue-50/30 hover:bg-blue-50/60 transition-all h-32" 
                    value={feedbackForm.comments} onChange={e => setFeedbackForm({...feedbackForm, comments: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Rating (1-5)</label>
                  <input required type="number" min="1" max="5" className="w-full px-4 py-2.5 border border-blue-100 rounded-xl outline-none bg-blue-50/30 hover:bg-blue-50/60 transition-all" 
                    value={feedbackForm.rating} onChange={e => setFeedbackForm({...feedbackForm, rating: parseInt(e.target.value)})} />
                </div>
                <button type="submit" className="btn-animated w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-2xl shadow-lg mt-4">
                  Submit Feedback ⭐
                </button>
              </form>
            </div>
            
            <div className="bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-lg border border-blue-100 animate-slide-right">
              <h2 className="text-xl font-bold gradient-text mb-6">Past Feedbacks</h2>
              <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
                {feedbacks.map((fb: any, i) => (
                  <div key={fb.id} className={`card-animated p-4 border border-blue-100 rounded-2xl bg-blue-50/30 animate-fade-in-up stagger-${(i % 5) + 1}`}>
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold text-gray-900">Interview #{fb.interviewId}</h4>
                      <span className="status-badge bg-yellow-50 px-2 py-1 rounded-lg text-sm border border-yellow-200 font-bold text-yellow-700">
                        ⭐ {fb.rating}/5
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed italic">"{fb.comments}"</p>
                  </div>
                ))}
                {feedbacks.length === 0 && <p className="text-gray-400 py-8 text-center">No feedbacks yet.</p>}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
