import { useEffect, useState, type FormEvent } from 'react';
import { Calendar, MessageCircle, Users, X } from 'lucide-react';
import { SALON_INFO, SALON_SERVICES } from '../data/salonData';

interface BookingModalProps {
  isOpen: boolean;
  initialService?: string;
  onClose: () => void;
}

export function BookingModal({
  isOpen,
  initialService = 'Bridal Makeup',
  onClose,
}: BookingModalProps) {
  const [name, setName] = useState('');
  const [service, setService] = useState(initialService);
  const [eventDate, setEventDate] = useState('');
  const [guests, setGuests] = useState('1');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (isOpen) {
      setService(initialService || 'Bridal Makeup');
    }
  }, [isOpen, initialService]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const lines = [
    'Hi Shikha Makeover, I would like to book an appointment.',
    '',
    `Name: ${name.trim() || 'Not provided'}`,
    `Service: ${service}`,
    `Preferred Date: ${eventDate || 'Flexible / To be discussed'}`,
    `Number of People: ${guests}`,
  ];
  if (notes.trim()) {
    lines.push(`Additional Details: ${notes.trim()}`);
  }
  const whatsappUrl = `https://wa.me/${SALON_INFO.whatsappDigits}?text=${encodeURIComponent(
    lines.join('\n')
  )}`;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink/60 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-t-xl border border-hairline bg-white shadow-xl sm:rounded-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between border-b border-hairline bg-blush/45 px-6 py-5">
          <div>
            <p className="text-xs font-medium tracking-wide text-gold">Appointment Request</p>
            <h2 id="booking-modal-title" className="mt-1 font-serif text-2xl font-semibold text-ink sm:text-3xl">
              Book with Shikha Makeover
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking form"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md text-muted hover:bg-white hover:text-ink"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 px-6 py-5">
          <div>
            <label htmlFor="booking-name" className="block text-xs font-medium text-ink sm:text-sm">
              Your Name
            </label>
            <input
              id="booking-name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Enter your full name"
              className="mt-1.5 w-full rounded-md border border-hairline bg-ivory px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-rose-accent focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="booking-service" className="block text-xs font-medium text-ink sm:text-sm">
              Select Service
            </label>
            <select
              id="booking-service"
              value={service}
              onChange={(event) => setService(event.target.value)}
              className="mt-1.5 w-full rounded-md border border-hairline bg-ivory px-3.5 py-2.5 text-sm text-ink focus:border-rose-accent focus:outline-none"
            >
              {SALON_SERVICES.map((item) => (
                <option key={item.id} value={item.name}>
                  {item.name}
                </option>
              ))}
              <option value="Bridal & Family Group Booking">Bridal & Family Group Booking</option>
            </select>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="booking-date" className="flex items-center gap-1.5 text-xs font-medium text-ink sm:text-sm">
                <Calendar className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                <span>Event Date</span>
              </label>
              <input
                id="booking-date"
                type="date"
                value={eventDate}
                onChange={(event) => setEventDate(event.target.value)}
                className="mt-1.5 w-full rounded-md border border-hairline bg-ivory px-3.5 py-2.5 text-sm text-ink focus:border-rose-accent focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="booking-guests" className="flex items-center gap-1.5 text-xs font-medium text-ink sm:text-sm">
                <Users className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                <span>People</span>
              </label>
              <select
                id="booking-guests"
                value={guests}
                onChange={(event) => setGuests(event.target.value)}
                className="mt-1.5 w-full rounded-md border border-hairline bg-ivory px-3.5 py-2.5 text-sm text-ink focus:border-rose-accent focus:outline-none"
              >
                <option value="1">1 person</option>
                <option value="2">2 people</option>
                <option value="3">3 people</option>
                <option value="4-5">4–5 people</option>
                <option value="6+">6+ people (Family / Group)</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="booking-notes" className="block text-xs font-medium text-ink sm:text-sm">
              Optional Note
            </label>
            <textarea
              id="booking-notes"
              rows={2}
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="Preferred time, saree draping, or hairstyling request..."
              className="mt-1.5 w-full resize-none rounded-md border border-hairline bg-ivory px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-rose-accent focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-2.5 pt-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-muted">
              Opens WhatsApp ({SALON_INFO.whatsappDisplay}) with your details pre-filled.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-md bg-whatsapp px-5 py-2.5 text-sm font-medium text-white hover:bg-whatsapp-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp whitespace-nowrap shrink-0"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Send on WhatsApp</span>
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
