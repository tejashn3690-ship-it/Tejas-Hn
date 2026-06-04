import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Calendar as CalendarIcon, Clock, User, CheckCircle2, X, Download, Scissors } from "lucide-react";
import { TEAM_MEMBERS } from "../data";

interface ConsultationBookerProps {
  onClose?: () => void;
}

export default function ConsultationBooker({ onClose }: ConsultationBookerProps) {
  const [step, setStep] = useState<"form" | "success">("form");
  const [selectedDate, setSelectedDate] = useState<string>("2026-06-15");
  const [selectedTime, setSelectedTime] = useState<string>("11:30 AM");
  const [selectedDesigner, setSelectedDesigner] = useState<string>(TEAM_MEMBERS[0].name);
  const [spaceType, setSpaceType] = useState<string>("Residential Villa");
  const [name, setName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [email, setEmail] = useState<string>("");

  const timeSlots = ["10:00 AM", "11:30 AM", "2:00 PM", "3:30 PM", "5:00 PM"];
  
  // Quick dates list for clean premium booking
  const availableDates = [
    { label: "Mon, Jun 15", value: "2026-06-15" },
    { label: "Tue, Jun 16", value: "2026-06-16" },
    { label: "Wed, Jun 17", value: "2026-06-17" },
    { label: "Thu, Jun 18", value: "2026-06-18" },
    { label: "Fri, Jun 19", value: "2026-06-19" },
    { label: "Sat, Jun 20", value: "2026-06-20" },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;
    setStep("success");
  };

  const handleDownloadTicket = () => {
    const content = `ATELIER DESIGN CONSULTATION TICKET
---------------------------------------
Booking ID: ATL-2026-${Math.floor(1000 + Math.random() * 9000)}
Client: ${name}
Space Type: ${spaceType}
Designer: ${selectedDesigner}
Date: ${selectedDate}
Time: ${selectedTime}
Location: Atelier Gallery, Vijay Nagar 3rd Stage, Mysuru
Phone: +91 90716 60004
---------------------------------------
Thank you for choosing luxury craftsmanship.`;

    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Atelier-Consultation-Ticket.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div id="booking-container" className="bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 md:p-8 max-w-2xl mx-auto shadow-2xl relative">
      {onClose && (
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 transition-colors"
          aria-label="Close"
          id="close-booking"
        >
          <X className="w-5 h-5" />
        </button>
      )}

      <AnimatePresence mode="wait">
        {step === "form" ? (
          <motion.div
            key="booking-form"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            id="form-step-wrapper"
          >
            <div className="mb-6">
              <span className="text-xs uppercase tracking-widest text-[#C5A059] font-mono font-medium">Atelier Mysuru</span>
              <h3 className="text-2xl md:text-3xl font-serif text-stone-900 dark:text-stone-100 mt-1">Book Design Consultation</h3>
              <p className="text-sm text-stone-600 dark:text-stone-400 mt-2">
                Draft your luxury design vision with our principal architects. Each slot is a dedicated 90-minute design planning session.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6" id="consultation-form-element">
              <div>
                <label className="block text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-2 font-mono">
                  Select Design Experts
                </label>
                <div className="grid grid-cols-2 gap-3" id="designer-selectors">
                  {TEAM_MEMBERS.map((member) => (
                    <button
                      key={member.name}
                      type="button"
                      onClick={() => setSelectedDesigner(member.name)}
                      className={`flex items-center gap-3 p-3 rounded-lg border text-left transition-all ${
                        selectedDesigner === member.name
                          ? "border-[#C5A059] bg-amber-500/5 dark:bg-amber-500/10 text-[#C5A059]"
                          : "border-stone-200 dark:border-stone-880 hover:border-stone-300 dark:hover:border-stone-700 bg-white dark:bg-stone-950 text-stone-700 dark:text-stone-300"
                      }`}
                      id={`designer-btn-${member.name.replace(/\s+/g, '-').toLowerCase()}`}
                    >
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-10 h-10 rounded-full object-cover border border-stone-200 dark:border-stone-850"
                      />
                      <div>
                        <p className="text-xs font-semibold">{member.name}</p>
                        <p className="text-[10px] text-stone-400 truncate">{member.role}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-2 font-mono" htmlFor="space-type">
                    Space Classification
                  </label>
                  <select
                    id="space-type"
                    value={spaceType}
                    onChange={(e) => setSpaceType(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 text-stone-800 dark:text-stone-200 focus:outline-none focus:ring-1 focus:ring-[#C5A059]"
                  >
                    <option value="Residential Villa">Residential Villa</option>
                    <option value="Luxury Apartment">Luxury Apartment</option>
                    <option value="Master Bedroom Suite">Master Bedroom Suite</option>
                    <option value="Modular Kitchen Block">Modular Kitchen Block</option>
                    <option value="Showroom & Commercial">Showroom & Commercial Space</option>
                    <option value="Bespoke Executive Office">Bespoke Executive Office</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-2 font-mono" htmlFor="full-name">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="full-name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter full name"
                    className="w-full px-4 py-3 rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 text-stone-800 dark:text-stone-200 focus:outline-none focus:ring-1 focus:ring-[#C5A059]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-2 font-mono">
                  Select Discussion Date
                </label>
                <div className="grid grid-cols-3 md:grid-cols-6 gap-2" id="date-grid-container">
                  {availableDates.map((date) => (
                    <button
                      key={date.value}
                      type="button"
                      onClick={() => setSelectedDate(date.value)}
                      className={`py-2 px-1 text-center rounded-lg border text-xs transition-all flex flex-col items-center justify-center ${
                        selectedDate === date.value
                          ? "border-[#C5A059] bg-[#C5A059]/10 text-[#C5A059] font-semibold"
                          : "border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 hover:border-stone-300 dark:hover:border-stone-700 text-stone-700 dark:text-stone-300"
                      }`}
                      id={`date-btn-${date.value}`}
                    >
                      <CalendarIcon className="w-3.5 h-3.5 mb-1 opacity-70" />
                      <span>{date.label.split(", ")[1]}</span>
                      <span className="text-[9px] text-stone-400">{date.label.split(", ")[0]}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-2 font-mono">
                  Select Time Slot
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2" id="time-grid-container">
                  {timeSlots.map((time) => (
                    <button
                      key={time}
                      type="button"
                      onClick={() => setSelectedTime(time)}
                      className={`py-2 text-center rounded-lg border text-xs transition-all ${
                        selectedTime === time
                          ? "border-[#C5A059] bg-[#C5A059]/10 text-[#C5A059] font-semibold"
                          : "border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 hover:border-stone-300 dark:hover:border-stone-700 text-stone-600 dark:text-stone-400"
                      }`}
                      id={`time-btn-${time.replace(/[:\s]/g, '-').toLowerCase()}`}
                    >
                      <Clock className="w-3 h-3 inline mr-1 opacity-70" />
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-2 font-mono" htmlFor="contact-phone">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="contact-phone"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-3 rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 text-stone-800 dark:text-stone-200 focus:outline-none focus:ring-1 focus:ring-[#C5A059]"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-2 font-mono" htmlFor="contact-email">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="contact-email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@gmail.com"
                    className="w-full px-4 py-3 rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 text-stone-800 dark:text-stone-200 focus:outline-none focus:ring-1 focus:ring-[#C5A059]"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-[#C5A059] hover:bg-[#B3936B] text-white py-3.5 px-6 rounded-lg font-mono tracking-widest text-xs uppercase font-semibold transition-all duration-300 transform shadow-md hover:shadow-xl hover:-translate-y-0.5"
                  id="submit-consultation-btn"
                >
                  Confirm Expert Booking
                </button>
              </div>
            </form>
          </motion.div>
        ) : (
          <motion.div
            key="booking-success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="text-center py-8"
            id="success-step-wrapper"
          >
            <div className="inline-flex justify-center items-center w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 mb-6" id="success-checkmark-container">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            
            <span className="text-xs uppercase tracking-widest text-emerald-500 font-mono font-semibold block mb-1">Reservation Confirmed</span>
            <h3 className="text-3xl font-serif text-stone-900 dark:text-stone-50">Studio Appointment Reserved</h3>
            <p className="text-sm text-stone-600 dark:text-stone-400 mt-3 max-w-md mx-auto">
              Welcome to the elite collective. Your design appointment at our Vijay Nagar 3rd Stage Gallery, Mysuru is locked. We have synchronized your invitation card below.
            </p>

            <div className="my-8 max-w-sm mx-auto bg-white dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-xl p-6 text-left relative shadow-xl font-mono overflow-hidden" id="invitation-ticket">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#C5A059]" />
              <div className="flex justify-between items-start border-b border-dashed border-stone-200 dark:border-stone-800 pb-4 mb-4">
                <div>
                  <h4 className="text-xs font-semibold text-stone-500 uppercase">ATELIER GALLERY</h4>
                  <p className="text-lg font-bold font-serif text-[#C5A059]">MYSURU</p>
                </div>
                <div className="text-right">
                  <h4 className="text-[10px] font-semibold text-stone-400">BOOKING ID</h4>
                  <p className="text-xs font-bold text-stone-700 dark:text-stone-300">ATL-2026-6450</p>
                </div>
              </div>

              <div className="space-y-3 text-xs text-stone-700 dark:text-stone-300">
                <div className="flex justify-between">
                  <span className="text-stone-400">CLIENT:</span>
                  <span className="font-semibold text-stone-900 dark:text-stone-100">{name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-400">DESIGNER:</span>
                  <span className="font-semibold">{selectedDesigner}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-400">SPACE FOCUS:</span>
                  <span className="font-semibold">{spaceType}</span>
                </div>
                <div className="flex justify-between border-t border-stone-100 dark:border-stone-900 pt-3 mt-3">
                  <span className="text-stone-400">APPOINTMENT:</span>
                  <span className="font-bold text-[#C5A059]">{selectedDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-400">TIME SLOT:</span>
                  <span className="font-bold text-[#C5A059]">{selectedTime}</span>
                </div>
                <div className="border-t border-dashed border-stone-200 dark:border-stone-800 pt-4 mt-3 flex items-center justify-between text-[10px] text-stone-400">
                  <span>ATELIER GALLERY, MYSURU</span>
                  <span>+91 90716 60004</span>
                </div>
              </div>
              <div className="absolute left-0 bottom-16 w-3 h-6 bg-stone-50 dark:bg-stone-900 rounded-r-full -translate-x-1.5 border-y border-r border-stone-200 dark:border-stone-800" />
              <div className="absolute right-0 bottom-16 w-3 h-6 bg-stone-50 dark:bg-stone-900 rounded-l-full translate-x-1.5 border-y border-l border-stone-200 dark:border-stone-800" />
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-sm mx-auto" id="ticket-action-buttons">
              <button
                type="button"
                onClick={handleDownloadTicket}
                className="flex-1 bg-stone-900 dark:bg-stone-100 dark:text-stone-950 text-white font-mono hover:bg-stone-800 dark:hover:bg-stone-200 text-[11px] uppercase tracking-wider py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-all font-semibold"
                id="ticket-download-btn"
              >
                <Download className="w-3.5 h-3.5" />
                Download Ticket
              </button>
              <button
                type="button"
                onClick={() => {
                  setStep("form");
                  setName("");
                  setPhone("");
                  setEmail("");
                }}
                className="bg-transparent border border-stone-300 dark:border-stone-700 text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 font-mono text-[11px] uppercase tracking-wider py-3 px-4 rounded-lg transition-all font-semibold"
                id="reset-booking-btn"
              >
                Book another
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
