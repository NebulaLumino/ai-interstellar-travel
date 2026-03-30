'use client';

import { useState } from 'react';

const SYSTEM_PROMPT = `You are an expert astrophysicist and interstellar travel analyst. Generate a comprehensive feasibility study and propulsion concepts report based on the user's input. Cover:
1. Mission overview and objectives
2. Distance and time analysis
3. Propulsion system options (ion, fusion, antimatter, warp concepts)
4. Energy requirements
5. Key challenges and risks
6. Recommended approach
Format as a detailed markdown report with technical depth.`;

export default function InterstellarTravelPage() {
  const [destination, setDestination] = useState('');
  const [technology, setTechnology] = useState('combined');
  const [missionType, setMissionType] = useState('probe');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    if (!destination.trim()) return;
    setLoading(true);
    setOutput('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `Generate a comprehensive interstellar travel feasibility study and propulsion concepts report.\n\nDestination/Target: ${destination}\nPreferred Propulsion Technology: ${technology}\nMission Type: ${missionType}\n\nProvide a detailed technical analysis.`,
          system: SYSTEM_PROMPT,
        }),
      });
      const data = await res.json();
      setOutput(data.output || data.error || 'No output received.');
    } catch {
      setOutput('Error generating report. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-3xl">🚀</span>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Interstellar Travel Feasibility Study
            </h1>
          </div>
          <p className="text-gray-400 text-sm">
            AI-powered generator for interstellar mission planning, propulsion concepts, and feasibility analysis.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-indigo-300 uppercase tracking-wider mb-1.5">
                Destination / Target Star System
              </label>
              <input
                type="text"
                value={destination}
                onChange={e => setDestination(e.target.value)}
                placeholder="e.g. Proxima Centauri, TRAPPIST-1, Kepler-442b"
                className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-3 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-indigo-300 uppercase tracking-wider mb-1.5">
                Propulsion Technology
              </label>
              <select
                value={technology}
                onChange={e => setTechnology(e.target.value)}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
              >
                <option value="combined">Integrated Analysis (All Technologies)</option>
                <option value="ion">Ion Propulsion</option>
                <option value="nuclear-fusion">Nuclear Fusion (D-T / D-He3)</option>
                <option value="antimatter">Antimatter Catalyzed Propulsion</option>
                <option value="solar-sail">Solar / Laser Sail</option>
                <option value="warp">Warp Drive (Alcubierre / Theoretical)</option>
                <option value="generational">Generation Ship</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-indigo-300 uppercase tracking-wider mb-1.5">
                Mission Type
              </label>
              <select
                value={missionType}
                onChange={e => setMissionType(e.target.value)}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
              >
                <option value="probe">Unmanned Probe</option>
                <option value="manned-flyby">Manned Flyby</option>
                <option value="manned-landing">Manned Landing / Colony</option>
                <option value="generation-ship">Generation Ship</option>
                <option value="nanocraft">Nanocraft (Starlight)</option>
              </select>
            </div>

            <button
              onClick={generate}
              disabled={loading || !destination.trim()}
              className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 disabled:cursor-not-allowed text-white font-semibold py-2.5 px-4 rounded-lg text-sm transition-colors"
            >
              {loading ? '⚡ Generating...' : '🚀 Generate Feasibility Study'}
            </button>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-gray-800/40 border border-gray-700 rounded-xl p-5 min-h-[500px]">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-indigo-300 uppercase tracking-wider">📄 Report Output</span>
                {output && (
                  <button
                    onClick={() => navigator.clipboard.writeText(output)}
                    className="text-xs text-gray-400 hover:text-white transition"
                  >
                    📋 Copy
                  </button>
                )}
              </div>
              {loading && (
                <div className="space-y-3 animate-pulse">
                  {[1,2,3].map(i => (
                    <div key={i} className="h-3 bg-gray-700 rounded w-full" />
                  ))}
                  <div className="h-3 bg-gray-700 rounded w-3/4" />
                </div>
              )}
              {!loading && !output && (
                <p className="text-gray-500 text-sm italic">
                  Enter a destination and click generate to produce a feasibility study and propulsion concepts report.
                </p>
              )}
              {!loading && output && (
                <pre className="text-sm text-gray-200 whitespace-pre-wrap font-mono leading-relaxed">
                  {output}
                </pre>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
