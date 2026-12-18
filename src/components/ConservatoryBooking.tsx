import React, { useState, useEffect } from 'react';
import { CONSERVATORY_EVENTS, ConservatoryEvent } from '../data/workshops';
import {
  Calendar,
  Clock,
  Users,
  Check,
  Ticket,
  Bell,
  MessageSquare,
  Mail,
  MapPin,
  Sparkles,
  Phone,
  ShieldCheck,
  Sun,
  Sunset,
  CloudSun,
} from 'lucide-react';

interface ConservatoryBookingProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedEventId?: string;
  defaultName?: string;
  defaultPhone?: string;
  defaultEmail?: string;
  onBookingConfirmed?: (booking: {
    passCode: string;
    eventTitle: string;
    date: string;
    time: string;
    attendees: number;
    total: number;
    name: string;
    phone: string;
    email: string;
  }) => void;
  onOpenNotifications?: () => void;
  onOpenGmailHub?: (params?: { recipient?: string; subject?: string; body?: string }) => void;
}

const EVENT_IMAGES: Record<string, string> = {
  'canopy-glasshouse-tour': '/src/assets/images/hero_botanical_sanctuary_1794124721668.jpg',
  'rare-aroid-propagation': '/src/assets/images/plant_variegated_monstera_1794124723097.jpg',
  'living-moss-terrarium': '/src/assets/images/plant_terrace_sanctuary_1797577106851.jpg',
};

const TIME_SLOTS = [
  {
    value: '10:00 AM',
    label: '10:00 AM',
    vibe: 'Morning Canopy Light',
    Icon: Sun,
  },
  {
    value: '1:00 PM',
    label: '1:00 PM',
    vibe: 'Afternoon Botany Lab',
    Icon: CloudSun,
  },
  {
    value: '3:30 PM',
    label: '3:30 PM',
    vibe: 'Golden Hour Mist Walk',
    Icon: Sunset,
  },
];

export const ConservatoryBooking: React.FC<ConservatoryBookingProps> = ({
  preselectedEventId,
  defaultName = 'Punam',
  defaultPhone = '8320406768',
  defaultEmail = 'majumderp937@gmail.com',
  onBookingConfirmed,
  onOpenNotifications,
  onOpenGmailHub,
}) => {
  const [selectedEventId, setSelectedEventId] = useState<string>(
    preselectedEventId || CONSERVATORY_EVENTS[0].id
  );
  const [attendeeCount, setAttendeeCount] = useState<number>(2);
  const [visitDate, setVisitDate] = useState<string>('2026-11-14');
  const [timeSlot, setTimeSlot] = useState<string>('10:00 AM');
  const [guestName, setGuestName] = useState<string>(defaultName);
  const [guestPhone, setGuestPhone] = useState<string>(defaultPhone);
  const [guestEmail, setGuestEmail] = useState<string>(defaultEmail);
  const [confirmationPass, setConfirmationPass] = useState<{
    code: string;
    event: ConservatoryEvent;
    attendees: number;
    date: string;
    slot: string;
    name: string;
    phone: string;
    email: string;
    total: number;
  } | null>(null);

  useEffect(() => {
    if (defaultName) setGuestName(defaultName);
    if (defaultPhone) setGuestPhone(defaultPhone);
    if (defaultEmail) setGuestEmail(defaultEmail);
  }, [defaultName, defaultPhone, defaultEmail]);

  const activeEvent =
    CONSERVATORY_EVENTS.find((e) => e.id === selectedEventId) || CONSERVATORY_EVENTS[0];

  const totalCost = activeEvent.pricePerPerson * attendeeCount;

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !guestEmail.trim()) return;

    const cleanPhone = guestPhone.trim() || '8320406768';
    const passCode = `PGS-${Math.floor(100000 + Math.random() * 900000)}`;

    setConfirmationPass({
      code: passCode,
      event: activeEvent,
      attendees: attendeeCount,
      date: visitDate,
      slot: timeSlot,
      name: guestName.trim(),
      phone: cleanPhone,
      email: guestEmail.trim(),
      total: totalCost,
    });

    if (onBookingConfirmed) {
      onBookingConfirmed({
        passCode,
        eventTitle: activeEvent.title,
        date: visitDate,
        time: timeSlot,
        attendees: attendeeCount,
        total: totalCost,
        name: guestName.trim(),
        phone: cleanPhone,
        email: guestEmail.trim(),
      });
    }
  };

  return (
    <section id="workshops" className="py-16 md:py-24 bg-[#FAF9F6] border-b border-[#E7ECE4]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="text-xs uppercase tracking-wider text-[#465A4F] font-semibold mb-2 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#2D5A3F]" />
              <span>Surat Glasshouse Pavilion · Book Visit 2026</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#13241B]">
              Conservatory Tours & Masterclasses
            </h2>
          </div>
          <p className="text-sm text-[#5D7065] max-w-md font-light leading-relaxed">
            Step under our serene botanical canopy in Pandesara, Surat. Reserve guided walks,
            aroid propagation workshops, and closed terrarium sessions with instant SMS & Gmail passes.
          </p>
        </div>

        {/* Workshop Cards Grid with Botanical Photography */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CONSERVATORY_EVENTS.map((event) => {
            const isSelected = event.id === selectedEventId;
            const imgSrc = EVENT_IMAGES[event.id] || EVENT_IMAGES['canopy-glasshouse-tour'];
            return (
              <div
                key={event.id}
                onClick={() => setSelectedEventId(event.id)}
                className={`bg-white rounded-3xl overflow-hidden border transition-all cursor-pointer flex flex-col justify-between hover:-translate-y-1 ${
                  isSelected
                    ? 'border-[#2D5A3F] ring-2 ring-[#2D5A3F]/20 shadow-lg'
                    : 'border-[#E7ECE4] shadow-sm hover:border-[#C8D6C4]'
                }`}
              >
                <div>
                  {/* Cover Image with Measured Scrim */}
                  <div className="relative h-48 overflow-hidden bg-[#1A3828]">
                    <img
                      src={imgSrc}
                      alt={event.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D1E15]/85 via-[#0D1E15]/25 to-transparent" />
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-full bg-white/95 text-[#13241B] text-[10px] font-mono font-bold shadow-xs flex items-center gap-1">
                        <Clock className="w-3 h-3 text-[#2D5A3F]" />
                        {event.duration}
                      </span>
                    </div>
                    {isSelected && (
                      <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#1A3828] text-white text-[10px] font-semibold flex items-center gap-1 shadow-xs">
                        <Check className="w-3 h-3 text-[#88C5A0]" />
                        <span>Selected</span>
                      </div>
                    )}
                    <div className="absolute bottom-3 left-4 right-4 text-white">
                      <div className="text-[10px] font-mono uppercase tracking-wider text-[#B5D8C3]">
                        {event.subtitle}
                      </div>
                    </div>
                  </div>

                  <div className="p-6 pb-4">
                    <h3 className="font-serif text-xl font-bold text-[#13241B] mb-2 leading-snug">
                      {event.title}
                    </h3>
                    <p className="text-xs text-[#55695C] leading-relaxed mb-4 font-light">
                      {event.description}
                    </p>

                    {/* Key Highlights */}
                    <div className="space-y-2 mb-5 text-xs text-[#465A4F]">
                      {event.highlights.map((h, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-[#2D5A3F] shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-[#EEF2EB] text-xs text-[#6B7D72] flex items-center justify-between font-mono">
                      <span className="truncate pr-2">
                        Host: <span className="text-[#13241B] font-sans font-medium">{event.instructor}</span>
                      </span>
                      <span className="shrink-0 flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-[#2D5A3F]" />
                        Max {event.maxGroupSize}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Price & Booking Trigger */}
                <div className="px-6 py-4 bg-[#FAF9F6] border-t border-[#EEF2EB] flex items-center justify-between">
                  <div>
                    <span className="text-[11px] text-[#788E81] block">Per Participant</span>
                    <span className="font-mono text-xl font-bold text-[#13241B] tabular-nums">
                      ₹{event.pricePerPerson.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedEventId(event.id);
                      setConfirmationPass(null);
                      const modal = document.getElementById('booking-modal-anchor');
                      if (modal) modal.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className={`px-4 py-2 text-xs font-semibold rounded-xl transition-colors shadow-sm ${
                      isSelected
                        ? 'bg-[#2D5A3F] text-white hover:bg-[#1A3828]'
                        : 'bg-[#1A3828] text-white hover:bg-[#254F39]'
                    }`}
                  >
                    {isSelected ? 'Selected · Book Below' : 'Reserve Date'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Anchor point for booking section */}
        <div id="booking-modal-anchor" className="scroll-mt-24" />

        {/* Embedded Attractive Booking Panel */}
        <div className="mt-12 bg-white rounded-3xl border border-[#DCE4DA] shadow-md overflow-hidden max-w-5xl mx-auto">
          {confirmationPass ? (
            <div className="p-6 sm:p-10 text-center">
              <div className="w-16 h-16 rounded-full bg-[#EAEFE8] text-[#2D5A3F] flex items-center justify-center mx-auto mb-4 border border-[#C8D6C4]">
                <Ticket className="w-8 h-8" />
              </div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#2D5A3F] font-semibold">
                Instant Conservatory Reservation Confirmed
              </span>
              <h3 className="font-serif text-3xl font-bold text-[#13241B] mt-1 mb-2">
                Your Conservatory Pass is Issued
              </h3>
              <p className="text-sm text-[#55695C] max-w-md mx-auto mb-7">
                Welcome, <strong className="text-[#13241B]">{confirmationPass.name}</strong>! Present
                this pass at our Pandesara Glasshouse reception on arrival.
              </p>

              {/* Boarding-Pass Style Digital Ticket */}
              <div className="max-w-lg mx-auto rounded-3xl border border-[#C8D6C4] bg-[#FAF9F6] overflow-hidden shadow-sm text-left mb-6">
                <div className="bg-[#1A3828] text-white px-6 py-4 flex items-center justify-between">
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-widest text-[#88C5A0]">
                      The Paradise Garden Service · 2026 Pass
                    </div>
                    <div className="font-mono text-lg font-bold tracking-wide mt-0.5">
                      {confirmationPass.code}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] text-[#B5D8C3] uppercase">Total Fee</div>
                    <div className="font-mono text-lg font-bold tabular-nums">
                      ₹{confirmationPass.total.toLocaleString('en-IN')}
                    </div>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div>
                    <div className="text-[11px] font-mono uppercase text-[#788E81]">Experience</div>
                    <div className="font-serif text-lg font-bold text-[#13241B]">
                      {confirmationPass.event.title}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-3 border-t border-dashed border-[#DCE4DA] text-xs">
                    <div>
                      <span className="text-[10px] uppercase text-[#788E81] block">Lead Guest</span>
                      <span className="font-semibold text-[#13241B]">{confirmationPass.name}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase text-[#788E81] block">Date</span>
                      <span className="font-mono font-semibold text-[#13241B]">{confirmationPass.date}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase text-[#788E81] block">Session Slot</span>
                      <span className="font-mono font-semibold text-[#13241B]">{confirmationPass.slot}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase text-[#788E81] block">Guests</span>
                      <span className="font-semibold text-[#13241B]">{confirmationPass.attendees} persons</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase text-[#788E81] block">SMS Phone</span>
                      <span className="font-mono font-semibold text-[#13241B]">+91 {confirmationPass.phone}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase text-[#788E81] block">Location</span>
                      <span className="font-semibold text-[#13241B]">Pandesara, Surat</span>
                    </div>
                  </div>

                  <div className="text-[11px] text-[#55695C] bg-white p-3 rounded-xl border border-[#E7ECE4] flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#2D5A3F] shrink-0" />
                    <span>
                      Includes canopy walk, Krishna Tulsi herbal tisane, and a complimentary nursery sapling takeaway.
                    </span>
                  </div>
                </div>
              </div>

              {/* Instant Notification & Gmail Verification Box */}
              <div className="bg-[#EEF4ED] p-5 rounded-2xl border border-[#C8DBC4] max-w-lg mx-auto text-left mb-6 space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#1A3828]">
                  <span className="inline-flex items-center gap-2">
                    <Bell className="w-4 h-4 text-[#2D5A3F]" />
                    <span>Pass Notifications & Gmail Dispatch Ready</span>
                  </span>
                  <span className="text-[10px] font-mono bg-[#1A3828] text-white px-2 py-0.5 rounded-full">
                    Logged
                  </span>
                </div>

                <div className="text-[11px] text-[#33463B] font-mono space-y-1.5 bg-white p-3 rounded-xl border border-[#D9E6D5]">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-3.5 h-3.5 text-[#0284C7] shrink-0" />
                    <span>
                      SMS Reply Sent to: <strong>+91 {confirmationPass.phone}</strong>
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-[#D97706] shrink-0" />
                    <span>
                      Pass Logged for: <strong>{confirmationPass.email}</strong>
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  {onOpenNotifications && (
                    <button
                      type="button"
                      onClick={onOpenNotifications}
                      className="w-full py-2.5 px-3 bg-[#1A3828] text-white text-xs font-semibold rounded-xl hover:bg-[#254F39] transition-colors flex items-center justify-center gap-1.5 shadow-xs"
                    >
                      <Bell className="w-3.5 h-3.5" />
                      <span>Open Notification Center</span>
                    </button>
                  )}
                  {onOpenGmailHub && (
                    <button
                      type="button"
                      onClick={() => {
                        onOpenGmailHub({
                          recipient: confirmationPass.email,
                          subject: `Conservatory Pass: ${confirmationPass.code} - ${confirmationPass.event.title}`,
                          body: `Namaste ${confirmationPass.name},\n\nYour Conservatory Access Pass at The Paradise Garden Service is confirmed!\n\nPASS DETAILS:\n• Pass Code: ${confirmationPass.code}\n• Experience: ${confirmationPass.event.title}\n• Scheduled Date: ${confirmationPass.date} at ${confirmationPass.slot}\n• Guests: ${confirmationPass.attendees} persons\n• Mobile Helpline: +91 ${confirmationPass.phone}\n• Total Fee: ₹${confirmationPass.total.toLocaleString('en-IN')}\n\nLocation: The Victorian Glasshouse Pavilion, Mani Nagar, Pandesara, Surat.\n\nWarm regards,\nPunam & The Paradise Garden Service Team`,
                        });
                      }}
                      className="w-full py-2.5 px-3 bg-white border border-[#DCE4DA] text-[#13241B] text-xs font-semibold rounded-xl hover:bg-[#F2F5F0] transition-colors flex items-center justify-center gap-2 shadow-xs"
                    >
                      <div className="w-3.5 h-3.5 rounded-full bg-[#EA4335] text-white flex items-center justify-center text-[8px] font-bold">
                        M
                      </div>
                      <span>Send Pass via Your Gmail</span>
                    </button>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setConfirmationPass(null)}
                className="px-6 py-2.5 text-xs font-semibold text-[#1A3828] bg-[#EAEFE8] hover:bg-[#DCE4DA] rounded-xl transition-colors"
              >
                Book Another Experience
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left 7 Cols: Interactive Booking Form */}
              <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10">
                <div className="mb-6">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#2D5A3F] font-semibold mb-1">
                    Instant Pass & SMS + Gmail Confirmation
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#13241B]">
                    Book Your Conservatory Visit
                  </h3>
                  <p className="text-xs text-[#55695C] mt-1">
                    Choose your experience, preferred time of day, and guest contact details below.
                  </p>
                </div>

                <form onSubmit={handleBooking} className="space-y-5">
                  {/* Experience Select */}
                  <div>
                    <label className="block text-xs font-semibold text-[#13241B] mb-1.5">
                      Selected Conservatory Experience
                    </label>
                    <select
                      value={selectedEventId}
                      onChange={(e) => setSelectedEventId(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs bg-[#FAF9F6] border border-[#DCE4DA] rounded-xl text-[#13241B] focus:outline-none focus:ring-1 focus:ring-[#2D5A3F]"
                    >
                      {CONSERVATORY_EVENTS.map((evt) => (
                        <option key={evt.id} value={evt.id}>
                          {evt.title} — ₹{evt.pricePerPerson.toLocaleString('en-IN')}/person
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Date & Guest Stepper */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#13241B] mb-1.5">
                        Visit Date
                      </label>
                      <input
                        type="date"
                        required
                        value={visitDate}
                        onChange={(e) => setVisitDate(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-xs bg-[#FAF9F6] border border-[#DCE4DA] rounded-xl text-[#13241B] focus:outline-none focus:ring-1 focus:ring-[#2D5A3F]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#13241B] mb-1.5">
                        Number of Guests
                      </label>
                      <div className="flex items-center justify-between px-3 py-1.5 bg-[#FAF9F6] border border-[#DCE4DA] rounded-xl">
                        <button
                          type="button"
                          onClick={() => setAttendeeCount(Math.max(1, attendeeCount - 1))}
                          className="w-7 h-7 rounded-lg bg-white border border-[#DCE4DA] hover:bg-[#EAEFE8] font-bold text-sm text-[#13241B]"
                        >
                          -
                        </button>
                        <span className="font-mono text-xs font-bold text-[#13241B] tabular-nums">
                          {attendeeCount} {attendeeCount === 1 ? 'Guest' : 'Guests'}
                        </span>
                        <button
                          type="button"
                          onClick={() => setAttendeeCount(Math.min(activeEvent.maxGroupSize, attendeeCount + 1))}
                          className="w-7 h-7 rounded-lg bg-white border border-[#DCE4DA] hover:bg-[#EAEFE8] font-bold text-sm text-[#13241B]"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Visual Time Slot Selector */}
                  <div>
                    <label className="block text-xs font-semibold text-[#13241B] mb-1.5">
                      Choose Session Lighting & Time
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {TIME_SLOTS.map(({ value, label, vibe, Icon }) => {
                        const active = timeSlot === value;
                        return (
                          <button
                            key={value}
                            type="button"
                            onClick={() => setTimeSlot(value)}
                            className={`p-3 rounded-xl border text-left transition-all ${
                              active
                                ? 'bg-[#EEF4ED] border-[#2D5A3F] text-[#13241B] shadow-xs'
                                : 'bg-[#FAF9F6] border-[#DCE4DA] text-[#55695C] hover:border-[#B8D4B6]'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-mono text-xs font-bold text-[#13241B]">
                                {label}
                              </span>
                              <Icon className={`w-3.5 h-3.5 ${active ? 'text-[#2D5A3F]' : 'text-[#788E81]'}`} />
                            </div>
                            <div className="text-[10px] text-[#55695C] mt-1">{vibe}</div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Lead Guest, Phone & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#13241B] mb-1.5">
                        Lead Guest Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Punam"
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-xs bg-[#FAF9F6] border border-[#DCE4DA] rounded-xl text-[#13241B] focus:outline-none focus:ring-1 focus:ring-[#2D5A3F]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#13241B] mb-1.5">
                        Mobile Number (SMS Pass)
                      </label>
                      <div className="relative">
                        <Phone className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#788E81]" />
                        <input
                          type="tel"
                          required
                          placeholder="e.g. 8320406768"
                          value={guestPhone}
                          onChange={(e) => setGuestPhone(e.target.value)}
                          className="w-full pl-8 pr-3.5 py-2.5 text-xs bg-[#FAF9F6] border border-[#DCE4DA] rounded-xl text-[#13241B] focus:outline-none focus:ring-1 focus:ring-[#2D5A3F]"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#13241B] mb-1.5">
                      Confirmation Email (Gmail Pass)
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. majumderp937@gmail.com"
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs bg-[#FAF9F6] border border-[#DCE4DA] rounded-xl text-[#13241B] focus:outline-none focus:ring-1 focus:ring-[#2D5A3F]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 text-xs font-semibold text-white bg-[#1A3828] hover:bg-[#254F39] rounded-xl transition-all shadow-md active:scale-95 flex items-center justify-center gap-2"
                  >
                    <Ticket className="w-4 h-4 text-[#88C5A0]" />
                    <span>
                      Confirm Visit & Issue Pass (₹{totalCost.toLocaleString('en-IN')})
                    </span>
                  </button>
                </form>
              </div>

              {/* Right 5 Cols: Rich Sanctuary Pass Preview & Inclusions */}
              <div className="lg:col-span-5 bg-[#1A3828] text-white p-6 sm:p-8 flex flex-col justify-between">
                <div className="space-y-5">
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#A7F3D0]">
                    <span>RESERVATION SUMMARY</span>
                    <span>SEASON 2026</span>
                  </div>

                  <div className="rounded-2xl overflow-hidden border border-white/15 bg-[#12281C]">
                    <img
                      src={EVENT_IMAGES[activeEvent.id] || EVENT_IMAGES['canopy-glasshouse-tour']}
                      alt={activeEvent.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-36 object-cover"
                    />
                    <div className="p-4">
                      <div className="text-[10px] font-mono uppercase text-[#88C5A0]">
                        {activeEvent.subtitle}
                      </div>
                      <h4 className="font-serif text-lg font-bold text-[#FAF9F6] mt-0.5">
                        {activeEvent.title}
                      </h4>
                      <div className="mt-2 text-xs text-[#D2DFD6] flex items-center gap-3 font-mono">
                        <span>{activeEvent.duration}</span>
                        <span>·</span>
                        <span>Host: {activeEvent.instructor}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2.5 text-xs text-[#D2DFD6]">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[#88C5A0]">
                      Complimentary Visit Perks
                    </div>
                    <div className="flex items-start gap-2">
                      <Sparkles className="w-4 h-4 text-[#A7F3D0] shrink-0 mt-0.5" />
                      <span>Welcome Krishna Tulsi & organic ginger herbal tisane tasting</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#A7F3D0] shrink-0 mt-0.5" />
                      <span>Complimentary potted sapling gift for every visitor</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Bell className="w-4 h-4 text-[#A7F3D0] shrink-0 mt-0.5" />
                      <span>Instant SMS pass (+91 {guestPhone || '8320406768'}) & Verified Gmail Hub receipt</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-[#A7F3D0] shrink-0 mt-0.5" />
                      <span>Mani Nagar, Pandesara, Surat, Gujarat 394221</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-white/15 space-y-2">
                  <div className="flex justify-between text-xs text-[#B5D8C3] font-mono">
                    <span>
                      ₹{activeEvent.pricePerPerson.toLocaleString('en-IN')} × {attendeeCount} guests
                    </span>
                    <span className="tabular-nums">₹{totalCost.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between items-baseline">
                    <span className="text-sm font-semibold text-[#FAF9F6]">Total Due (INR)</span>
                    <span className="font-mono text-2xl font-bold text-[#A7F3D0] tabular-nums">
                      ₹{totalCost.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="text-[11px] text-[#9BC4AC]">
                    Free rescheduling up to 24 hours before arrival · Helpline: +91 8320406768
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
