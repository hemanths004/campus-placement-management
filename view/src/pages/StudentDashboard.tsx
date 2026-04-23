import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Briefcase, ListTodo, MessageSquare, BookOpen, Clock, CheckCircle, ExternalLink, X, TrendingUp } from 'lucide-react';

export default function StudentDashboard() {
  const [activeTab, setActiveTab] = useState('opportunities');
  const [jobs, setJobs] = useState<any[]>([]);
  const [applications, setApplications] = useState<any[]>([]);
  const [feedbacks, setFeedbacks] = useState<any[]>([]);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [selectedJob, setSelectedJob] = useState<any>(null);
  const [cgpa, setCgpa] = useState('');
  const [branch, setBranch] = useState('');
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const studentId = user.userID;

  useEffect(() => { if (!studentId) navigate('/login'); }, [studentId, navigate]);
  useEffect(() => { fetchData(); }, [activeTab]);

  const fetchData = async () => {
    try {
      if (activeTab === 'opportunities') {
        const r = await fetch('http://localhost:8085/api/students/jobs');
        if (r.ok) setJobs(await r.json());
      } else if (activeTab === 'applications') {
        const r = await fetch(`http://localhost:8085/api/students/${studentId}/applications`);
        if (r.ok) setApplications(await r.json());
      } else if (activeTab === 'feedback') {
        const r = await fetch(`http://localhost:8085/api/students/${studentId}/feedback`);
        if (r.ok) setFeedbacks(await r.json());
      }
    } catch (err) { console.error(err); }
  };

  const openApplyModal = (job: any) => {
    setSelectedJob(job); setShowApplyModal(true);
    setCgpa(''); setBranch(''); setResumeFile(null);
  };

  const handleApplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedJob) { alert('Please select a job first.'); return; }
    if (!resumeFile) { alert('Please select a resume PDF file!'); return; }
    if (!cgpa) { alert('Please enter your CGPA.'); return; }
    if (!branch) { alert('Please enter your branch.'); return; }
    
    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('studentId', studentId.toString());
      formData.append('jobId', selectedJob.jobID.toString());
      formData.append('cgpa', cgpa);
      formData.append('branch', branch);
      formData.append('resume', resumeFile);

      const r = await fetch('http://localhost:8085/api/students/apply', { method: 'POST', body: formData });
      if (r.ok) { 
        alert('Applied successfully! 🎉'); 
        setShowApplyModal(false); 
        fetchData(); 
      } else { 
        let errorMsg = 'Failed to apply.';
        try { errorMsg = await r.text(); } catch(_) {}
        alert(errorMsg || 'Already applied, CGPA too low, or server error.'); 
      }
    } catch (err: any) { 
      alert('Network error: ' + err.message);
      console.error(err); 
    } finally {
      setSubmitting(false);
    }
  };

  const tabs = [
    { id: 'opportunities', icon: <Briefcase className="w-4 h-4"/>, label: 'Opportunities' },
    { id: 'applications',  icon: <ListTodo  className="w-4 h-4"/>, label: 'My Applications' },
    { id: 'feedback',      icon: <MessageSquare className="w-4 h-4"/>, label: 'Feedback' },
    { id: 'prep',          icon: <BookOpen  className="w-4 h-4"/>, label: 'Prep Resources' },
  ];

  const statusStyle = (s: string) => {
    if (s === 'ACCEPTED')  return 'bg-green-100 text-green-800  border-green-200';
    if (s === 'REJECTED')  return 'bg-red-100   text-red-800    border-red-200';
    if (s === 'SHORTLISTED') return 'bg-purple-100 text-purple-800 border-purple-200';
    return 'bg-amber-100 text-amber-800 border-amber-200';
  };

  return (
    <div className="min-h-screen pt-20 pb-10 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #eff6ff 0%, #f8f8ff 40%, #fdf4ff 70%, #f0fdf4 100%)' }}>

      {/* Background orbs */}
      <div className="orb-blue  fixed top-32  right-[5%]  w-52 h-52 bg-blue-200/20  rounded-full blur-3xl pointer-events-none" />
      <div className="orb-pink  fixed bottom-32 left-[5%]  w-44 h-44 bg-pink-200/15  rounded-full blur-3xl pointer-events-none" />
      <div className="orb-green fixed top-[60%] right-[25%] w-32 h-32 bg-green-200/10 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-6 relative z-10">

        {/* Header card */}
        <header className="bg-white/80 backdrop-blur-2xl rounded-3xl shadow-xl border border-blue-100/80 p-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="animate-slide-left">
            <div className="flex items-center gap-3 mb-1">
              <TrendingUp className="w-6 h-6 text-blue-500 animate-float" />
              <h1 className="text-3xl font-extrabold gradient-text">Student Portal</h1>
            </div>
            <p className="text-blue-400/80 text-sm font-medium pl-9">Welcome, {user.name || 'Student'} 👋 — Track your placement journey</p>
          </div>
          <div className="flex gap-1.5 bg-blue-50/80 backdrop-blur-sm p-1.5 rounded-2xl animate-slide-right border border-blue-100/50">
            {tabs.map(tab => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className={`tab-btn flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm ${
                  activeTab === tab.id
                    ? 'bg-white text-blue-700 shadow-lg active'
                    : 'text-gray-400 hover:text-blue-500'
                }`}>
                {tab.icon}
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>
        </header>

        {/* OPPORTUNITIES */}
        {activeTab === 'opportunities' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobs.map((job, i) => (
              <div key={job.jobID}
                className={`card-animated bg-white/85 backdrop-blur-lg p-6 rounded-3xl shadow-md border border-blue-50 flex flex-col justify-between animate-fade-in-up stagger-${(i % 5) + 1}`}>
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div className="icon-bounce p-3 bg-gradient-to-br from-blue-100 to-blue-50 text-blue-600 rounded-2xl shadow-inner">
                      <Briefcase className="w-6 h-6" />
                    </div>
                    <span className="flex items-center gap-1.5 bg-green-50 text-green-700 border border-green-200 px-3 py-1 rounded-full text-xs font-bold">
                      <span className="live-dot" /> LIVE
                    </span>
                  </div>
                  <h3 className="text-xl font-extrabold text-gray-900 mb-1">{job.companyName}</h3>
                  <p className="text-blue-500 text-sm font-semibold mb-4">📋 {job.role}</p>
                  <div className="space-y-2 mb-5">
                    <div className="flex items-center gap-2 text-sm">
                      <span className="text-gray-400 font-medium w-24 shrink-0">Eligibility</span>
                      <span className="text-gray-700 font-semibold">{job.eligibilityCriteria}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <span className="text-gray-400 font-medium w-24 shrink-0">Package</span>
                      <span className="bg-green-100 text-green-800 border border-green-200 px-2.5 py-0.5 rounded-lg text-xs font-bold">💰 {job.packageOffered} LPA</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <span className="text-gray-400 font-medium w-24 shrink-0">Min CGPA</span>
                      <span className="bg-pink-100 text-pink-800 border border-pink-200 px-2.5 py-0.5 rounded-lg text-xs font-bold">🎯 {job.minCgpa}</span>
                    </div>
                  </div>
                </div>
                <button onClick={() => openApplyModal(job)}
                  className="btn-animated w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-cyan-500 text-white font-bold py-3 rounded-2xl shadow-lg shadow-blue-200/50">
                  Apply with Resume 🚀
                </button>
              </div>
            ))}
            {!jobs.length && (
              <div className="col-span-full py-20 text-center animate-fade-in-up">
                <Briefcase className="w-20 h-20 mx-auto mb-4 text-blue-200 animate-float" />
                <p className="text-xl font-semibold text-gray-300">No opportunities posted yet.</p>
              </div>
            )}
          </div>
        )}

        {/* APPLY MODAL */}
        {showApplyModal && selectedJob && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-md modal-backdrop">
            <div className="bg-white/95 backdrop-blur-2xl rounded-3xl max-w-md w-full p-7 shadow-2xl border border-blue-100 modal-content">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-2xl font-extrabold gradient-text">Apply Now</h2>
                  <p className="text-blue-400 text-sm">{selectedJob.companyName} · {selectedJob.role}</p>
                </div>
                <button onClick={() => setShowApplyModal(false)}
                  className="btn-animated text-gray-300 hover:text-red-500 hover:bg-red-50 p-2 rounded-xl border border-transparent hover:border-red-200">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <form onSubmit={handleApplySubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1.5">Your CGPA</label>
                  <input required type="number" step="0.01" min="0" max="10" value={cgpa} onChange={e => setCgpa(e.target.value)}
                    className="w-full px-4 py-3 border border-blue-100 rounded-2xl bg-blue-50/40 text-sm font-medium" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1.5">Branch / Department</label>
                  <input required type="text" placeholder="e.g. Computer Science" value={branch} onChange={e => setBranch(e.target.value)}
                    className="w-full px-4 py-3 border border-blue-100 rounded-2xl bg-blue-50/40 text-sm font-medium" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1.5">Resume (PDF)</label>
                  <input type="file" accept=".pdf" onChange={e => e.target.files && setResumeFile(e.target.files[0])}
                    className="w-full px-4 py-3 border border-blue-100 rounded-2xl bg-blue-50/40 text-sm file:mr-4 file:py-1.5 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-bold file:bg-blue-100 file:text-blue-700 hover:file:bg-blue-200" />
                </div>
                <button type="submit" disabled={submitting}
                  className="btn-animated w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold py-3.5 rounded-2xl shadow-xl shadow-blue-300/40 mt-2 disabled:opacity-60 disabled:cursor-not-allowed">
                  {submitting ? 'Submitting...' : 'Submit Application 🎯'}
                </button>
              </form>
            </div>
          </div>
        )}

        {/* TRACKING */}
        {activeTab === 'applications' && (
          <div className="bg-white/85 backdrop-blur-2xl rounded-3xl shadow-xl border border-blue-100/80 overflow-hidden animate-fade-in-up">
            <div className="p-6 border-b border-blue-50 bg-gradient-to-r from-blue-50 to-indigo-50/50">
              <h2 className="text-xl font-extrabold gradient-text">📊 Application Tracker</h2>
              <p className="text-blue-400 text-sm mt-0.5">{applications.length} active application{applications.length !== 1 ? 's' : ''}</p>
            </div>
            {applications.map((app, i) => (
              <div key={app.applicationID}
                className={`p-6 border-b border-blue-50/60 last:border-0 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-blue-50/30 transition-all duration-250 animate-fade-in-up stagger-${(i % 5) + 1}`}>
                <div className="flex items-center gap-4">
                  <div className="icon-bounce p-3 bg-blue-50 text-blue-500 rounded-2xl">
                    <ListTodo className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">{app.jobCompanyName}</h4>
                    <p className="text-blue-400/80 text-xs flex items-center gap-1 mt-0.5">
                      <Clock className="w-3 h-3" /> Applied {new Date(app.appliedDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </p>
                  </div>
                </div>
                <span className={`status-badge border px-4 py-1.5 rounded-full text-xs font-bold tracking-wide ${statusStyle(app.status)}`}>
                  {app.status}
                </span>
              </div>
            ))}
            {!applications.length && (
              <div className="p-16 text-center text-gray-300 animate-fade-in-up">
                <ListTodo className="w-16 h-16 mx-auto mb-3 text-blue-100 animate-float" />
                <p>No applications yet. Apply for a job first!</p>
              </div>
            )}
          </div>
        )}

        {/* FEEDBACK */}
        {activeTab === 'feedback' && (
          <div className="bg-white/85 backdrop-blur-2xl rounded-3xl shadow-xl border border-blue-100/80 overflow-hidden animate-fade-in-up">
            <div className="p-6 border-b border-blue-50 bg-gradient-to-r from-purple-50 to-pink-50/50">
              <h2 className="text-xl font-extrabold gradient-text">💬 Interview Feedback</h2>
            </div>
            <div className="divide-y divide-blue-50">
              {feedbacks.map((fb, i) => (
                <div key={i} className={`p-6 hover:bg-blue-50/20 transition-all animate-fade-in-up stagger-${(i % 5) + 1}`}>
                  <div className="flex justify-between items-center mb-3">
                    <h4 className="font-bold text-gray-900">Interview #{fb.interviewId}</h4>
                    <span className="status-badge bg-amber-50 border border-amber-200 text-amber-700 px-3 py-1 rounded-full text-xs font-bold">⭐ {fb.rating}/5</span>
                  </div>
                  <p className="text-gray-600 italic bg-blue-50/40 px-4 py-3 rounded-2xl border border-blue-100/60 text-sm leading-relaxed">"{fb.comments}"</p>
                </div>
              ))}
              {!feedbacks.length && (
                <div className="p-16 text-center text-gray-300 animate-fade-in-up">No feedback available yet.</div>
              )}
            </div>
          </div>
        )}

        {/* PREP */}
        {activeTab === 'prep' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { icon: <CheckCircle className="w-7 h-7"/>, bg: 'from-blue-100 to-cyan-50', iconColor: 'text-blue-600', title: '1-on-1 Mock Interviews', desc: 'Book live mock interviews with industry experts to practice and get real-time feedback.', link: 'https://topmate.io', linkText: 'Book Session', accent: 'blue' },
              { icon: <BookOpen className="w-7 h-7"/>, bg: 'from-pink-100 to-rose-50', iconColor: 'text-pink-600', title: 'DSA Practice', desc: 'Strengthen your Data Structures & Algorithms with curated LeetCode problem sets.', link: 'https://leetcode.com', linkText: 'Go to LeetCode', accent: 'pink' },
              { icon: <TrendingUp className="w-7 h-7"/>, bg: 'from-green-100 to-emerald-50', iconColor: 'text-green-600', title: 'Aptitude & Logical', desc: 'Sharpen your quantitative aptitude and reasoning skills for placement tests.', link: 'https://www.indiabix.com', linkText: 'Practice Now', accent: 'green' },
              { icon: <MessageSquare className="w-7 h-7"/>, bg: 'from-purple-100 to-violet-50', iconColor: 'text-purple-600', title: 'HR Interview Prep', desc: 'Master common HR interview questions, etiquette and communication skills.', link: 'https://www.ambitionbox.com', linkText: 'Explore Questions', accent: 'purple' },
            ].map((card, i) => (
              <div key={i} className={`card-animated bg-white/85 backdrop-blur-lg p-8 rounded-3xl shadow-md border border-blue-50 animate-fade-in-up stagger-${i + 1}`}>
                <div className={`icon-bounce w-14 h-14 bg-gradient-to-br ${card.bg} ${card.iconColor} rounded-2xl flex items-center justify-center mb-6 shadow-inner animate-float`} style={{ animationDelay: `${i * 0.5}s` }}>
                  {card.icon}
                </div>
                <h3 className="text-xl font-extrabold text-gray-900 mb-2">{card.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">{card.desc}</p>
                <a href={card.link} target="_blank" rel="noreferrer"
                  className={`btn-animated inline-flex items-center gap-2 bg-${card.accent}-50 border border-${card.accent}-200 text-${card.accent}-700 hover:bg-${card.accent}-600 hover:text-white font-bold px-5 py-2.5 rounded-xl text-sm`}>
                  {card.linkText} <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
