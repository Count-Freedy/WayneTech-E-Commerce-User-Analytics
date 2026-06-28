'use client';

import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend, ScatterChart, Scatter, CartesianGrid, ZAxis } from 'recharts';

const COLORS = ['#f2c811', '#ef4444', '#3b82f6', '#10b981', '#8b5cf6'];

export default function HeatmapAnalysis() {
  const [url, setUrl] = useState('http://localhost:4000/');
  const [clicks, setClicks] = useState([]);
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('http://localhost:5000/api/analytics/metrics')
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setMetrics(data.data);
        }
      })
      .catch(err => console.error("Failed to load metrics", err));
  }, []);

  const fetchHeatmap = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`http://localhost:5000/api/pages/heatmap?url=${encodeURIComponent(url)}`);
      const data = await res.json();
      if (data.success) {
        setClicks(data.clicks);
      } else {
        setError('Failed to load telemetry data');
      }
    } catch (err) {
      console.error('Error fetching heatmap', err);
      setError('Signal lost. Network error.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 font-mono">
      <div className="flex justify-between items-center bg-[#0a0a0a] p-6 border border-[#2d2d2d] shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-red-500 opacity-5 rounded-full blur-3xl"></div>
        <div>
          <h1 className="text-2xl font-bold text-white tracking-widest uppercase mb-1">Tactical Analysis & Heatmap</h1>
          <p className="text-[#a3a3a3] text-sm">Global engagement metrics and spatial click mapping.</p>
        </div>
      </div>

      {metrics && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          <div className="bg-[#0a0a0a] p-6 border border-[#2d2d2d] relative overflow-hidden shadow-lg">
            <div className="absolute top-0 left-0 w-full h-1 bg-[#f2c811]"></div>
            <h3 className="text-xs font-bold text-[#888] uppercase tracking-widest mb-4">Avg Attention Span (Seconds per URL)</h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={metrics.timeSpent} layout="vertical" margin={{ left: 10, right: 30, top: 0, bottom: 0 }}>
                  <XAxis type="number" stroke="#555" tick={{ fill: '#888', fontSize: 10 }} />
                  <YAxis dataKey="_id" type="category" width={120} stroke="#555" tick={{ fill: '#888', fontSize: 10 }} 
                         tickFormatter={(val) => val.replace('http://localhost:4000', '')} />
                  <Tooltip 
                    cursor={{fill: '#141414'}}
                    contentStyle={{ backgroundColor: '#050505', borderColor: '#2d2d2d', color: '#fff' }} 
                    itemStyle={{ color: '#f2c811' }} 
                  />
                  <Bar dataKey="avgDuration" fill="#f2c811" name="Seconds" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-[#0a0a0a] p-6 border border-[#2d2d2d] relative overflow-hidden shadow-lg">
            <div className="absolute top-0 left-0 w-full h-1 bg-red-500"></div>
            <h3 className="text-xs font-bold text-[#888] uppercase tracking-widest mb-4">Top Interactive Targets</h3>
            <div className="h-64 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={metrics.topClicks}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="clicks"
                    nameKey="text"
                  >
                    {metrics.topClicks.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#050505', borderColor: '#2d2d2d', color: '#fff' }} 
                    itemStyle={{ color: '#f2c811' }} 
                  />
                  <Legend wrapperStyle={{ fontSize: '11px', color: '#888' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>
      )}

      <div className="bg-[#0a0a0a] p-6 border border-[#2d2d2d] flex gap-4 items-end relative overflow-hidden mt-8">
        <div className="absolute top-0 left-0 w-1 h-full bg-red-500"></div>
        <div className="flex-1 max-w-2xl pl-2">
          <label className="block text-xs font-bold text-[#888] uppercase tracking-widest mb-3">Target Coordinate Area (URL)</label>
          <input 
            type="text" 
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="w-full bg-[#141414] border border-[#2d2d2d] text-white rounded-sm px-4 py-3 focus:ring-1 focus:ring-red-500 focus:border-red-500 outline-none font-mono text-sm"
            placeholder="e.g. http://localhost:4000/"
          />
        </div>
        <button 
          onClick={fetchHeatmap}
          disabled={loading}
          className="bg-red-950/30 border border-red-500/50 text-red-500 px-8 py-3 text-sm uppercase tracking-widest font-bold hover:bg-red-500 hover:text-white disabled:opacity-50 transition-all"
        >
          {loading ? 'Scanning...' : 'Execute Scan'}
        </button>
      </div>

      {error && (
        <div className="bg-red-950/50 text-red-500 p-4 border-l-4 border-red-500 font-bold uppercase tracking-widest text-sm">
          [CRITICAL ERROR] {error}
        </div>
      )}

      <div className="bg-[#0a0a0a] border border-[#2d2d2d]">
        <div className="px-6 py-4 border-b border-[#2d2d2d] bg-[#141414] flex justify-between items-center">
          <h3 className="font-bold text-white uppercase tracking-widest">Scanner Overlay ({clicks.length} Signatures)</h3>
          <span className="text-xs text-red-500 bg-red-500/10 px-2 py-1 rounded animate-pulse font-bold">RADAR ACTIVE</span>
        </div>
        
        <div className="p-8 bg-[#050505] relative h-[600px] w-full">
          {clicks.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2d2d2d" />
                <XAxis 
                  type="number" 
                  dataKey="x_coordinate" 
                  name="X Coordinate" 
                  stroke="#888" 
                  tick={{ fill: '#888', fontSize: 12 }} 
                  label={{ value: 'X Axis (px)', position: 'insideBottom', offset: -10, fill: '#888' }}
                />
                <YAxis 
                  type="number" 
                  dataKey="y_coordinate" 
                  name="Y Coordinate" 
                  stroke="#888" 
                  tick={{ fill: '#888', fontSize: 12 }} 
                  reversed={true}
                  label={{ value: 'Y Axis (px)', angle: -90, position: 'insideLeft', fill: '#888' }}
                />
                <ZAxis type="number" range={[100, 100]} />
                <Tooltip 
                  cursor={{ strokeDasharray: '3 3', stroke: '#555' }}
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="bg-[#141414] border border-[#2d2d2d] p-4 shadow-2xl min-w-[200px] font-mono text-sm">
                          <div className="border-b border-[#2d2d2d] pb-2 mb-3">
                            <span className="text-red-500 font-bold uppercase tracking-widest text-xs">Intercept</span>
                          </div>
                          <div className="space-y-2">
                            <div className="flex justify-between"><span className="text-[#888]">Coords:</span> <span className="text-white">[{data.x_coordinate}, {data.y_coordinate}]</span></div>
                            <div className="flex justify-between"><span className="text-[#888]">Tag:</span> <span className="text-[#f2c811]">{data.element_tag || 'UNKNOWN'}</span></div>
                            {data.element_text && (
                              <div className="mt-2">
                                <span className="text-[#888] block mb-1">Target Text:</span>
                                <span className="text-white bg-[#050505] p-2 border border-[#2d2d2d] block text-xs">"{data.element_text}"</span>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Scatter data={clicks} fill="#ef4444" shape="circle" />
              </ScatterChart>
            </ResponsiveContainer>
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-[#555] font-bold uppercase tracking-widest text-xl">
              {!loading ? '[ NO SIGNATURES DETECTED ]' : '[ SCANNING... ]'}
            </div>
          )}
        </div>

        <div className="p-8 bg-[#141414] border-t border-[#2d2d2d]">
          <h4 className="text-[#888] text-xs font-bold uppercase tracking-widest mb-4">Raw Telemetry Data (Debug)</h4>
          <div className="text-xs font-mono text-[#a3a3a3] space-y-2">
            {clicks.length === 0 ? (
              <p>No telemetry received.</p>
            ) : (
              clicks.map((c, idx) => (
                <div key={idx} className="flex gap-4 border-b border-[#2d2d2d] pb-2">
                  <span className="text-[#f2c811]">X: {c.x_coordinate !== undefined ? c.x_coordinate : 'NULL'}</span>
                  <span className="text-[#f2c811]">Y: {c.y_coordinate !== undefined ? c.y_coordinate : 'NULL'}</span>
                  <span>Tag: {c.element_tag || 'N/A'}</span>
                  <span>Text: {c.element_text || 'N/A'}</span>
                  <span className="text-[#888]">Time: {c.timestamp}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
