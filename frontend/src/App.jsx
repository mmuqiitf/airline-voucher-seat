import React, { useState } from 'react';
import { QueryClient, QueryClientProvider, useMutation } from '@tanstack/react-query';
import { checkVoucher, generateVouchers } from './lib/api';
import AircraftSeatMap from './components/AircraftSeatMap';
import { Ticket, Plane, User, IdCard, Calendar, AlertCircle, CheckCircle2, RefreshCw, Sparkles } from 'lucide-react';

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
        // Proceed to generate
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

    // Step 1: Execute check mutation
    checkMutation.mutate({
      flightNumber: formData.flightNumber,
      date: formData.flightDate,
    });
  };

  const isLoading = checkMutation.isPending || generateMutation.isPending;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between p-4 md:p-8">
      {/* Background ambient glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -right-40 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto w-full relative z-10">
        {/* Header Section */}
        <header className="flex flex-col md:flex-row items-start md:items-center justify-between pb-8 mb-8 border-b border-slate-800/80 gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-gradient-to-tr from-blue-600 to-emerald-500 text-white shadow-lg shadow-blue-500/20">
              <Ticket className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-black tracking-tight text-white flex items-center gap-2">
                Airline Voucher Seat Assignment
              </h1>
              <p className="text-sm text-slate-400 mt-0.5">
                Promotional Seat Assignment Portal for Crew Members
              </p>
            </div>
          </div>
          <div className="px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-300 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            System Status: Active
          </div>
        </header>

        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Form Card */}
          <div className="lg:col-span-6 bg-slate-900/70 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-xl backdrop-blur-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-blue-400 font-semibold text-sm mb-6 uppercase tracking-wider">
                <Sparkles className="w-4 h-4" /> Flight & Crew Details
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Crew Name Input */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                    Crew Name <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-500" />
                    <input
                      type="text"
                      name="crewName"
                      value={formData.crewName}
                      onChange={handleInputChange}
                      placeholder="e.g. Sarah Connor"
                      className="w-full bg-slate-950/80 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                      required
                    />
                  </div>
                </div>

                {/* Crew ID Input */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                    Crew ID <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <IdCard className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-500" />
                    <input
                      type="text"
                      name="crewId"
                      value={formData.crewId}
                      onChange={handleInputChange}
                      placeholder="e.g. 98123"
                      className="w-full bg-slate-950/80 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                      required
                    />
                  </div>
                </div>

                {/* Flight Number Input */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                    Flight Number <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Plane className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-500" />
                    <input
                      type="text"
                      name="flightNumber"
                      value={formData.flightNumber}
                      onChange={handleInputChange}
                      placeholder="e.g. GA102"
                      className="w-full bg-slate-950/80 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all uppercase"
                      required
                    />
                  </div>
                </div>

                {/* Flight Date Input */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                    Flight Date <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-500" />
                    <input
                      type="date"
                      name="flightDate"
                      value={formData.flightDate}
                      onChange={handleInputChange}
                      className="w-full bg-slate-950/80 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                      required
                    />
                  </div>
                </div>

                {/* Aircraft Type Dropdown */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                    Aircraft Type <span className="text-rose-500">*</span>
                  </label>
                  <select
                    name="aircraftType"
                    value={formData.aircraftType}
                    onChange={handleInputChange}
                    className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                  >
                    <option value="ATR">ATR (72 Seats, Rows 1-18, Seats A C D F)</option>
                    <option value="Airbus 320">Airbus 320 (192 Seats, Rows 1-32, Seats A-F)</option>
                    <option value="Boeing 737 Max">Boeing 737 Max (192 Seats, Rows 1-32, Seats A-F)</option>
                  </select>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full mt-4 bg-gradient-to-r from-blue-600 via-indigo-600 to-emerald-500 hover:from-blue-500 hover:to-emerald-400 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-blue-600/25 transition-all duration-300 transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <RefreshCw className="w-5 h-5 animate-spin" />
                      Generating Assignments...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      Generate Vouchers
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Result & Feedback Area */}
          <div className="lg:col-span-6 flex flex-col justify-start">
            {/* Error State Banner */}
            {errorMessage && (
              <div className="bg-rose-950/40 border border-rose-500/30 rounded-2xl p-6 mb-6 flex items-start gap-4 text-rose-300 shadow-xl animate-shake">
                <AlertCircle className="w-6 h-6 text-rose-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-rose-200">Assignment Error</h4>
                  <p className="text-sm mt-1 text-rose-300/90 leading-relaxed">{errorMessage}</p>
                </div>
              </div>
            )}

            {/* Success Results State */}
            {successResult && (
              <div className="bg-gradient-to-b from-slate-900 to-slate-950 border border-emerald-500/30 rounded-2xl p-6 shadow-2xl animate-fade-in">
                <div className="flex items-center gap-3 mb-4 text-emerald-400">
                  <CheckCircle2 className="w-6 h-6 shrink-0" />
                  <div>
                    <h3 className="font-bold text-white text-lg">Vouchers Successfully Assigned</h3>
                    <p className="text-xs text-slate-400">
                      Flight {formData.flightNumber} • Date {formData.flightDate}
                    </p>
                  </div>
                </div>

                <AircraftSeatMap
                  aircraftType={formData.aircraftType}
                  assignedSeats={successResult.seats}
                />
              </div>
            )}

            {/* Default Placeholder State when empty */}
            {!errorMessage && !successResult && (
              <div className="h-full min-h-[350px] border-2 border-dashed border-slate-800 rounded-2xl p-8 flex flex-col items-center justify-center text-center text-slate-500 bg-slate-900/20">
                <div className="p-4 rounded-full bg-slate-900/80 mb-4 border border-slate-800">
                  <Plane className="w-8 h-8 text-slate-600 transform -rotate-45" />
                </div>
                <h4 className="text-slate-300 font-bold text-lg mb-1">Ready for Voucher Generation</h4>
                <p className="text-sm text-slate-500 max-w-xs leading-relaxed">
                  Enter crew & flight details on the left to generate 3 unique promotional seats.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <footer className="mt-12 text-center text-xs text-slate-600">
        Airline Voucher Seat Assignment System • Powered by React 19 & Laravel REST API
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
