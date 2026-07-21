import React, { useState } from 'react';
import { QueryClient, QueryClientProvider, useMutation } from '@tanstack/react-query';
import { checkVoucher, generateVouchers } from './lib/api';
import AircraftSeatMap from './components/AircraftSeatMap';
import { Ticket, Plane, User, IdCard, Calendar, AlertCircle, CheckCircle2, RefreshCw, Tag } from 'lucide-react';

const queryClient = new QueryClient();

function VoucherAssignmentApp() {
  const [formData, setFormData] = useState({
    crewName: '',
    crewId: '',
    flightNumber: '',
    flightDate: '',
    aircraftType: 'Airbus 320',
  });

  const [errorMessage, setErrorMessage] = useState(null);
  const [successResult, setSuccessResult] = useState(null);

  // TanStack Query Mutation for Generation Flow
  const generateMutation = useMutation({
    mutationFn: generateVouchers,
    onSuccess: (data) => {
      setSuccessResult(data);
      setErrorMessage(null);
    },
    onError: (error) => {
      setSuccessResult(null);
      const apiMessage =
        error.response?.data?.message ||
        error.response?.data?.errors
          ? Object.values(error.response.data.errors).flat().join(', ')
          : 'Failed to generate voucher assignments. Please try again.';
      setErrorMessage(apiMessage);
    },
  });

  // TanStack Query Mutation for Checking duplicates first
  const checkMutation = useMutation({
    mutationFn: checkVoucher,
    onSuccess: (data, variables) => {
      if (data.exists) {
        setSuccessResult(null);
        setErrorMessage(
          `Vouchers have already been generated for Flight ${variables.flightNumber} on ${variables.date}.`
        );
      } else {
        generateMutation.mutate({
          name: formData.crewName,
          id: formData.crewId,
          flightNumber: formData.flightNumber,
          date: formData.flightDate,
          aircraft: formData.aircraftType,
        });
      }
    },
    onError: (error) => {
      setSuccessResult(null);
      setErrorMessage(
        error.response?.data?.message || 'Error verifying flight voucher records.'
      );
    },
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrorMessage(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessResult(null);

    if (!formData.crewName || !formData.crewId || !formData.flightNumber || !formData.flightDate) {
      setErrorMessage('Please fill in all required fields.');
      return;
    }

    checkMutation.mutate({
      flightNumber: formData.flightNumber,
      date: formData.flightDate,
    });
  };

  const isLoading = checkMutation.isPending || generateMutation.isPending;

  return (
    <div className="page-shell">
      <div className="page-content">
        {/* Header */}
        <header className="site-header">
          <div className="site-header__brand">
            <div className="brand-icon" aria-hidden="true">
              <Ticket size={18} />
            </div>
            <div>
              <h1 className="brand-title">Airline Voucher Seat Assignment</h1>
              <p className="brand-subtitle">Promotional Seat Assignment Portal for Crew Members</p>
            </div>
          </div>
          <div className="status-badge" role="status" aria-label="System status: active">
            <span className="status-badge__dot" aria-hidden="true" />
            System Status: Active
          </div>
        </header>

        {/* Main Grid */}
        <div className="main-grid">
          {/* Form Card */}
          <div className="card">
            <div className="card__label" aria-hidden="true">
              <Tag size={12} />
              Flight &amp; Crew Details
            </div>

            <form onSubmit={handleSubmit} noValidate aria-label="Voucher generation form">
              {/* Crew Name */}
              <div className="field">
                <label className="field__label" htmlFor="crewName">
                  Crew Name <abbr title="required">*</abbr>
                </label>
                <div className="input-wrap">
                  <User className="input-wrap__icon" aria-hidden="true" />
                  <input
                    id="crewName"
                    type="text"
                    name="crewName"
                    value={formData.crewName}
                    onChange={handleInputChange}
                    placeholder="e.g. Sarah Connor…"
                    className="input"
                    autoComplete="name"
                    required
                    aria-required="true"
                  />
                </div>
              </div>

              {/* Crew ID */}
              <div className="field">
                <label className="field__label" htmlFor="crewId">
                  Crew ID <abbr title="required">*</abbr>
                </label>
                <div className="input-wrap">
                  <IdCard className="input-wrap__icon" aria-hidden="true" />
                  <input
                    id="crewId"
                    type="text"
                    name="crewId"
                    value={formData.crewId}
                    onChange={handleInputChange}
                    placeholder="e.g. 98123…"
                    className="input"
                    autoComplete="off"
                    spellCheck={false}
                    required
                    aria-required="true"
                  />
                </div>
              </div>

              {/* Flight Number */}
              <div className="field">
                <label className="field__label" htmlFor="flightNumber">
                  Flight Number <abbr title="required">*</abbr>
                </label>
                <div className="input-wrap">
                  <Plane className="input-wrap__icon" aria-hidden="true" />
                  <input
                    id="flightNumber"
                    type="text"
                    name="flightNumber"
                    value={formData.flightNumber}
                    onChange={handleInputChange}
                    placeholder="e.g. GA102…"
                    className="input"
                    autoComplete="off"
                    spellCheck={false}
                    style={{ textTransform: 'uppercase' }}
                    required
                    aria-required="true"
                  />
                </div>
              </div>

              {/* Flight Date */}
              <div className="field">
                <label className="field__label" htmlFor="flightDate">
                  Flight Date <abbr title="required">*</abbr>
                </label>
                <div className="input-wrap">
                  <Calendar className="input-wrap__icon" aria-hidden="true" />
                  <input
                    id="flightDate"
                    type="date"
                    name="flightDate"
                    value={formData.flightDate}
                    onChange={handleInputChange}
                    className="input"
                    autoComplete="off"
                    required
                    aria-required="true"
                  />
                </div>
              </div>

              {/* Aircraft Type */}
              <div className="field">
                <label className="field__label" htmlFor="aircraftType">
                  Aircraft Type <abbr title="required">*</abbr>
                </label>
                <select
                  id="aircraftType"
                  name="aircraftType"
                  value={formData.aircraftType}
                  onChange={handleInputChange}
                  className="select"
                  aria-required="true"
                >
                  <option value="ATR">ATR — 72 Seats, Rows 1–18, Seats A C D F</option>
                  <option value="Airbus 320">Airbus 320 — 192 Seats, Rows 1–32, Seats A–F</option>
                  <option value="Boeing 737 Max">Boeing 737 Max — 192 Seats, Rows 1–32, Seats A–F</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="btn-primary"
                aria-busy={isLoading}
              >
                {isLoading ? (
                  <>
                    <RefreshCw size={15} className="animate-spin" aria-hidden="true" />
                    Generating…
                  </>
                ) : (
                  <>
                    <Ticket size={15} aria-hidden="true" />
                    Generate Vouchers
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Results Column */}
          <div aria-live="polite" aria-atomic="true">
            {/* Error State */}
            {errorMessage && (
              <div className="alert alert--error animate-fade-in" role="alert">
                <AlertCircle className="alert__icon" aria-hidden="true" />
                <div>
                  <p className="alert__title">Assignment Error</p>
                  <p className="alert__body">{errorMessage}</p>
                </div>
              </div>
            )}

            {/* Success State */}
            {successResult && (
              <div className="result-panel animate-fade-in">
                <div className="result-panel__header">
                  <div className="result-panel__badge" aria-hidden="true">
                    <CheckCircle2 size={14} />
                  </div>
                  <div>
                    <h2 className="result-panel__title">Vouchers Successfully Assigned</h2>
                    <p className="result-panel__meta">
                      Flight {formData.flightNumber} &bull; {formData.flightDate}
                    </p>
                  </div>
                </div>
                <div className="result-panel__body">
                  <AircraftSeatMap
                    aircraftType={formData.aircraftType}
                    assignedSeats={successResult.seats}
                  />
                </div>
              </div>
            )}

            {/* Empty State */}
            {!errorMessage && !successResult && (
              <div className="empty-state" aria-label="No results yet">
                <div className="empty-state__icon" aria-hidden="true">
                  <Plane size={20} style={{ transform: 'rotate(-45deg)' }} />
                </div>
                <h2 className="empty-state__title">Ready for Voucher Generation</h2>
                <p className="empty-state__desc">
                  Enter crew &amp; flight details on the left to generate 3&nbsp;unique promotional seats.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <footer className="site-footer">
        Airline Voucher Seat Assignment System &bull; Powered by React &amp; Laravel REST API
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <VoucherAssignmentApp />
    </QueryClientProvider>
  );
}
