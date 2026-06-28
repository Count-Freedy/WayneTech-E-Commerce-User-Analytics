'use client';

import React, { useState, useEffect } from 'react';

export default function SessionsReport() {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedSession, setExpandedSession] = useState(null);
  const [sessionEvents, setSessionEvents] = useState([]);
  const [eventsLoading, setEventsLoading] = useState(false);

  const fetchSessions = () => {
    setLoading(true);
    fetch('http://localhost:5000/api/sessions')
      .then(res => res.json())
      .then(data => {
        if (data.success) setSessions(data.sessions);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to fetch sessions', err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchSessions();
  }, []);

  const handleRowClick = async (sessionId) => {
    if (expandedSession === sessionId) {
      setExpandedSession(null);
      return;
    }
    
    setExpandedSession(sessionId);
    setEventsLoading(true);
    
    try {
      const res = await fetch(`http://localhost:5000/api/sessions/${sessionId}/events`);
      const data = await res.json();
      if (data.success) {
        setSessionEvents(data.events);
      }
    } catch (err) {
      console.error('Failed to fetch events', err);
    } finally {
      setEventsLoading(false);
    }
  };

  const handleClearDatabase = async () => {
    if (!confirm('WARNING: You are about to wipe all surveillance data. Proceed?')) return;
    
    try {
      const res = await fetch('http://localhost:5000/api/events/clear', { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setSessions([]);
        setExpandedSession(null);
        alert('Database cleared successfully.');
      }
    } catch (err) {
      console.error('Failed to clear database', err);
    }
  };

  return (
    <div className="space-y-8 font-mono">
      <div className="flex justify-between items-center bg-[#0a0a0a] p-6 border border-[#2d2d2d] shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#f2c811] opacity-5 rounded-full blur-3xl"></div>
        <div>
          <h1 className="text-2xl font-bold text-white tracking-widest uppercase mb-1">Global Surveillance</h1>
          <p className="text-[#a3a3a3] text-sm">Monitoring live session trajectories and behavioral endpoints.</p>
        </div>
        <div className="flex gap-4 relative z-10">
          <button 
            onClick={fetchSessions}
            className="bg-[#141414] border border-[#f2c811] text-[#f2c811] px-6 py-2 text-sm uppercase tracking-widest hover:bg-[#f2c811] hover:text-black transition-all flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
            Sync Data
          </button>
          <button 
            onClick={handleClearDatabase}
            className="bg-red-950/30 border border-red-500/50 text-red-500 px-6 py-2 text-sm uppercase tracking-widest hover:bg-red-500 hover:text-white transition-all flex items-center gap-2"
          >
            Purge DB
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#0a0a0a] p-6 border border-[#2d2d2d] relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-1 bg-[#f2c811]"></div>
          <p className="text-sm text-[#888] font-bold uppercase tracking-widest">Active Targets</p>
          <p className="text-4xl font-bold text-white mt-4 group-hover:scale-110 transition-transform origin-left">{loading ? '...' : sessions.length}</p>
        </div>
        <div className="bg-[#0a0a0a] p-6 border border-[#2d2d2d] relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-1 bg-blue-500"></div>
          <p className="text-sm text-[#888] font-bold uppercase tracking-widest">Total Intercepts</p>
          <p className="text-4xl font-bold text-white mt-4 group-hover:scale-110 transition-transform origin-left">
            {loading ? '...' : sessions.reduce((acc, curr) => acc + curr.eventCount, 0)}
          </p>
        </div>
        <div className="bg-[#0a0a0a] p-6 border border-[#2d2d2d] relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-1 bg-green-500"></div>
          <p className="text-sm text-[#888] font-bold uppercase tracking-widest">Avg Activity / Target</p>
          <p className="text-4xl font-bold text-white mt-4 group-hover:scale-110 transition-transform origin-left">
            {loading || sessions.length === 0 ? '...' : (sessions.reduce((acc, curr) => acc + curr.eventCount, 0) / sessions.length).toFixed(1)}
          </p>
        </div>
      </div>

      <div className="bg-[#0a0a0a] border border-[#2d2d2d]">
        <div className="px-6 py-4 border-b border-[#2d2d2d] bg-[#141414] flex justify-between items-center">
          <h3 className="font-bold text-white uppercase tracking-widest">Target Logs</h3>
          <span className="text-xs text-[#f2c811] bg-[#f2c811]/10 px-2 py-1 rounded animate-pulse">LIVE</span>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#050505] text-[#888] text-xs uppercase tracking-widest border-b border-[#2d2d2d]">
                <th className="p-4 font-bold">Session ID</th>
                <th className="p-4 font-bold">Event Count</th>
                <th className="p-4 font-bold">First Intercept</th>
                <th className="p-4 font-bold">Last Intercept</th>
              </tr>
            </thead>
            <tbody className="text-sm text-[#e5e5e5]">
              {loading ? (
                <tr><td colSpan="4" className="p-8 text-center text-[#888]">Decrypting data stream...</td></tr>
              ) : sessions.length === 0 ? (
                <tr><td colSpan="4" className="p-8 text-center text-[#888]">No targets detected. Standby.</td></tr>
              ) : (
                sessions.map(session => (
                  <React.Fragment key={session._id}>
                    <tr 
                      onClick={() => handleRowClick(session._id)}
                      className={`border-b border-[#2d2d2d] cursor-pointer hover:bg-[#141414] transition-colors ${expandedSession === session._id ? 'bg-[#141414]' : ''}`}
                    >
                      <td className="p-4 font-mono text-[#f2c811] text-xs">{session._id}</td>
                      <td className="p-4">{session.eventCount}</td>
                      <td className="p-4 text-[#a3a3a3]">{new Date(session.firstEventAt).toLocaleString()}</td>
                      <td className="p-4 text-[#a3a3a3]">{new Date(session.lastEventAt).toLocaleString()}</td>
                    </tr>
                    
                    {expandedSession === session._id && (
                      <tr>
                        <td colSpan="4" className="p-0 bg-[#050505] border-b border-[#2d2d2d]">
                          <div className="p-6 border-l-2 border-[#f2c811] m-4 bg-[#0a0a0a] shadow-inner relative">
                            <h4 className="font-bold text-white uppercase tracking-widest mb-6 border-b border-[#2d2d2d] pb-2 inline-block">Detailed Trajectory</h4>
                            {eventsLoading ? (
                              <p className="text-[#888]">Analyzing telemetry...</p>
                            ) : (
                              <div className="space-y-6">
                                {sessionEvents.map((evt, idx) => (
                                  <div key={idx} className="flex items-start gap-6 text-sm relative">
                                    <div className="w-24 text-[#888] text-xs pt-1 font-mono text-right">
                                      {new Date(evt.timestamp).toLocaleTimeString()}
                                    </div>
                                    <div className="relative flex flex-col items-center">
                                      <div className={`w-3 h-3 rounded-full mt-1.5 shadow-[0_0_8px_currentColor] z-10 ${evt.event_type === 'page_view' ? 'bg-green-500 text-green-500' : evt.event_type === 'page_leave' ? 'bg-red-500 text-red-500' : 'bg-[#f2c811] text-[#f2c811]'}`}></div>
                                      {idx !== sessionEvents.length - 1 && <div className="w-px h-full bg-[#333] absolute top-4"></div>}
                                    </div>
                                    <div className="flex-1 pb-4">
                                      <p className="font-bold text-white uppercase text-xs tracking-wider flex items-center gap-2">
                                        {evt.event_type.replace('_', ' ')}
                                      </p>
                                      <p className="text-[#a3a3a3] truncate mt-1 text-xs bg-[#141414] p-2 inline-block border border-[#2d2d2d] rounded">
                                        {evt.page_url}
                                      </p>
                                      
                                      {evt.event_type === 'click' && (
                                        <div className="mt-2 text-xs grid grid-cols-2 gap-4 bg-[#141414] p-3 border border-[#2d2d2d] rounded inline-block w-full max-w-md">
                                          <div><span className="text-[#888]">Coordinates:</span> <span className="text-[#f2c811] font-mono">[{evt.x_coordinate}, {evt.y_coordinate}]</span></div>
                                          <div><span className="text-[#888]">Element:</span> <span className="text-[#f2c811] font-mono">{evt.element_tag || 'UNKNOWN'}</span></div>
                                          {evt.element_text && <div className="col-span-2"><span className="text-[#888]">Target Text:</span> <span className="text-white">"{evt.element_text}"</span></div>}
                                        </div>
                                      )}
                                      
                                      {evt.event_type === 'page_leave' && (
                                        <div className="mt-2 text-xs grid grid-cols-2 gap-4 bg-[#141414] p-3 border border-[#2d2d2d] rounded inline-block w-full max-w-md border-l-2 border-l-red-500">
                                          <div><span className="text-[#888]">Time on Page:</span> <span className="text-red-400 font-bold">{evt.duration} sec</span></div>
                                          <div><span className="text-[#888]">Max Scroll Depth:</span> <span className="text-red-400 font-bold">{evt.scroll_depth}%</span></div>
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
