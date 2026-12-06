import React, { useState } from 'react';
import { MessageCircle, Send, CheckCircle2 } from 'lucide-react';
import { useCMS } from '../context/CMSContext';
import { openWhatsAppInquiry } from '../lib/whatsapp';

interface WhatsAppInquiryFormProps {
  defaultCourse?: string;
  batches?: string[];
  accommodations?: string[];
  compact?: boolean;
}

export const WhatsAppInquiryForm: React.FC<WhatsAppInquiryFormProps> = ({
  defaultCourse = 'General Himalayan Yoga Inquiry',
  batches = [],
  accommodations = ['Twin Himalayan Room', 'Triple Sanctuary Share', 'Private Cedar Cottage'],
  compact = false,
}) => {
  const { db, addInquiry } = useCMS();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [courseTitle, setCourseTitle] = useState(defaultCourse);
  const [batchDate, setBatchDate] = useState(batches[0] || 'Flexible / Upcoming');
  const [accommodation, setAccommodation] = useState(accommodations[0] || 'Twin Himalayan Room');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await addInquiry({
      name: name || 'Prospective Student',
      email,
      phone,
      courseTitle,
      accommodation,
      batchDate,
      message,
    });

    const formattedMessage = [
      `Namaste ${db.settings.schoolName}!`,
      `I would like to inquire about: *${courseTitle}*`,
      `Name: ${name || 'Not specified'}`,
      email ? `Email: ${email}` : '',
      phone ? `Phone: ${phone}` : '',
      batchDate ? `Preferred Batch: ${batchDate}` : '',
      accommodation ? `Room Preference: ${accommodation}` : '',
      message ? `Message: ${message}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    setSubmitted(true);
    openWhatsAppInquiry(db.settings.whatsappNumber, formattedMessage);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {submitted && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>
            Inquiry saved & redirecting to WhatsApp (+91 {db.settings.whatsappNumber})!
          </span>
        </div>
      )}

      <div className={compact ? 'space-y-3' : 'grid grid-cols-1 sm:grid-cols-2 gap-4'}>
        <div>
          <label className="block text-xs font-semibold text-[#1B342B] mb-1">Your Full Name *</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Ananya Sharma"
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#1B342B]/15 bg-white text-sm focus:outline-none focus:border-[#C86D3B]"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#1B342B] mb-1">Email Address</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#1B342B]/15 bg-white text-sm focus:outline-none focus:border-[#C86D3B]"
          />
        </div>
      </div>

      <div className={compact ? 'space-y-3' : 'grid grid-cols-1 sm:grid-cols-2 gap-4'}>
        <div>
          <label className="block text-xs font-semibold text-[#1B342B] mb-1">WhatsApp / Phone</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 / International number"
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#1B342B]/15 bg-white text-sm focus:outline-none focus:border-[#C86D3B]"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#1B342B] mb-1">Program</label>
          <select
            value={courseTitle}
            onChange={(e) => setCourseTitle(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#1B342B]/15 bg-white text-sm focus:outline-none focus:border-[#C86D3B]"
          >
            {db.courses.map((c) => (
              <option key={c.id} value={c.title}>
                {c.title}
              </option>
            ))}
            <option value="General Himalayan Yoga Inquiry">General Himalayan Yoga Inquiry</option>
          </select>
        </div>
      </div>

      {batches.length > 0 && (
        <div className={compact ? 'space-y-3' : 'grid grid-cols-1 sm:grid-cols-2 gap-4'}>
          <div>
            <label className="block text-xs font-semibold text-[#1B342B] mb-1">Preferred Batch Dates</label>
            <select
              value={batchDate}
              onChange={(e) => setBatchDate(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#1B342B]/15 bg-white text-sm focus:outline-none focus:border-[#C86D3B]"
            >
              {batches.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
              <option value="Custom / Later Dates">Custom / Later Dates</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#1B342B] mb-1">Accommodation Tier</label>
            <select
              value={accommodation}
              onChange={(e) => setAccommodation(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#1B342B]/15 bg-white text-sm focus:outline-none focus:border-[#C86D3B]"
            >
              {accommodations.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      <div>
        <label className="block text-xs font-semibold text-[#1B342B] mb-1">Questions or Goals</label>
        <textarea
          rows={compact ? 2 : 3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your practice experience, travel dates, or questions..."
          className="w-full px-3.5 py-2.5 rounded-xl border border-[#1B342B]/15 bg-white text-sm focus:outline-none focus:border-[#C86D3B]"
        />
      </div>

      <button
        type="submit"
        className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white py-3.5 px-5 rounded-xl font-semibold text-sm shadow-lg hover:shadow-xl transition-all cursor-pointer"
      >
        <MessageCircle className="w-4 h-4" />
        <span>Send Inquiry on WhatsApp ({db.settings.whatsappNumber})</span>
        <Send className="w-3.5 h-3.5" />
      </button>
    </form>
  );
};
