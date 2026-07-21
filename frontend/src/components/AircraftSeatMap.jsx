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

  const displayRows = [];
  for (let r = minRow; r <= maxRow; r++) {
    displayRows.push(r);
  }

  return (
    <>
      {/* Seat Cards */}
      <div className="seat-cards" aria-label="Assigned voucher seats">
        {assignedSeats.map((seat, index) => (
          <div key={seat} className="seat-card" aria-label={`Winner ${index + 1}: Seat ${seat}`}>
            <div className="seat-card__badge">Winner #{index + 1}</div>
            <div className="seat-card__label">Seat Code</div>
            <div className="seat-card__code">{seat}</div>
          </div>
        ))}
      </div>

      {/* Visual Cabin Layout */}
      <div>
        <div className="seat-map-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Plane size={14} aria-hidden="true" style={{ color: 'var(--color-text-muted)', transform: 'rotate(-45deg)' }} />
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-text-secondary)' }}>
              Aircraft Seat Map
            </span>
            <span style={{ fontSize: '0.6875rem', color: 'var(--color-text-muted)' }}>
              {aircraftType} ({columns.join(' ')})
            </span>
          </div>
          <div className="seat-map-legend" aria-label="Legend: green seats are assigned voucher seats">
            <div className="seat-map-legend__dot" aria-hidden="true" />
            Assigned Seats
          </div>
        </div>

        <div className="seat-map" role="img" aria-label={`Seat map for ${aircraftType} showing assigned voucher seats`}>
          <div className="seat-map__section-label">Cockpit / Front</div>

          <div>
            {displayRows.map((rowNum) => (
              <div key={rowNum} className="seat-row">
                <span className="seat-row__num" aria-hidden="true">{rowNum}</span>
                <div className="seat-row__seats">
                  {columns.map((col, idx) => {
                    const seatCode = `${rowNum}${col}`;
                    const isAssigned = assignedSeats.includes(seatCode);
                    const isAisle = isATR ? idx === 1 : idx === 2;

                    return (
                      <React.Fragment key={col}>
                        <div
                          className={`seat ${isAssigned ? 'seat--assigned' : 'seat--available'}`}
                          title={isAssigned ? `Assigned: ${seatCode}` : seatCode}
                          aria-label={isAssigned ? `Seat ${seatCode} — assigned` : `Seat ${seatCode}`}
                        >
                          {col}
                        </div>
                        {isAisle && <div className="seat-aisle" aria-hidden="true" />}
                      </React.Fragment>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="seat-map__section-label seat-map__section-label--bottom">Cabin Rear</div>
        </div>
      </div>
    </>
  );
}
