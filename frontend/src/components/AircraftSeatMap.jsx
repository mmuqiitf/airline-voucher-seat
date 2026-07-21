import React from 'react';
import { Plane } from 'lucide-react';

export default function AircraftSeatMap({ aircraftType, assignedSeats = [] }) {
  if (!assignedSeats || assignedSeats.length === 0) return null;

  const isATR = aircraftType === 'ATR';
  const columns = isATR ? ['A', 'C', 'D', 'F'] : ['A', 'B', 'C', 'D', 'E', 'F'];
  
  // Extract row numbers from assigned seats for focused view
  const assignedRows = assignedSeats.map((s) => parseInt(s.replace(/\D/g, ''), 10));
  const minRow = Math.max(1, Math.min(...assignedRows) - 1);
  const maxRow = Math.min(isATR ? 18 : 32, Math.max(...assignedRows) + 1);

  // Generate row list for focused view
  const displayRows = [];
  for (let r = minRow; r <= maxRow; r++) {
    displayRows.push(r);
  }

  return (
    <div className="mt-8 p-6 rounded-2xl bg-gradient-to-b from-slate-900 via-slate-900/90 to-slate-950 border border-slate-800 shadow-2xl relative overflow-hidden">
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
            <Plane className="w-5 h-5 transform -rotate-45" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white tracking-wide">Aircraft Seat Map</h3>
            <p className="text-xs text-slate-400">
              {aircraftType} • Layout ({columns.join(' ')})
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="inline-block w-3 h-3 rounded-full bg-emerald-500 ring-4 ring-emerald-500/20"></span>
          <span className="text-slate-300 font-medium">Assigned Voucher Seats</span>
        </div>
      </div>

      {/* Seat Cards Grid */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {assignedSeats.map((seat, index) => (
          <div
            key={seat}
            className="group relative bg-gradient-to-br from-slate-800 to-slate-900 p-4 rounded-xl border border-emerald-500/30 hover:border-emerald-400 transition-all duration-300 shadow-lg hover:shadow-emerald-500/10"
          >
            <div className="absolute top-2 right-2 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              Winner #{index + 1}
            </div>
            <div className="text-xs text-slate-400 uppercase font-semibold tracking-wider">Seat Code</div>
            <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300 mt-1">
              {seat}
            </div>
          </div>
        ))}
      </div>

      {/* Visual Cabin Layout */}
      <div className="relative max-w-md mx-auto p-4 rounded-xl bg-slate-950/80 border border-slate-800/80 backdrop-blur-sm">
        <div className="text-center text-[11px] font-semibold text-slate-500 uppercase tracking-widest mb-4">
          Cockpit / Front
        </div>

        <div className="space-y-2">
          {displayRows.map((rowNum) => (
            <div key={rowNum} className="flex items-center justify-center gap-2">
              <span className="w-6 text-right text-xs font-mono text-slate-500">{rowNum}</span>
              
              <div className="flex items-center gap-1.5 bg-slate-900/60 p-1.5 rounded-lg border border-slate-800">
                {columns.map((col, idx) => {
                  const seatCode = `${rowNum}${col}`;
                  const isAssigned = assignedSeats.includes(seatCode);
                  const isAisle = isATR ? idx === 1 : idx === 2;

                  return (
                    <React.Fragment key={col}>
                      <div
                        className={`w-9 h-9 rounded-md flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                          isAssigned
                            ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/30 scale-105 ring-2 ring-emerald-300 animate-pulse'
                            : 'bg-slate-800/60 text-slate-500 border border-slate-700/50'
                        }`}
                        title={isAssigned ? `Assigned Seat ${seatCode}` : `Available Seat ${seatCode}`}
                      >
                        {col}
                      </div>

                      {/* Aisle spacing */}
                      {isAisle && <div className="w-4 h-full" />}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center text-[11px] font-semibold text-slate-500 uppercase tracking-widest mt-4">
          Cabin Rear
        </div>
      </div>
    </div>
  );
}
