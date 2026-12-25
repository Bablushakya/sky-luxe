import { useEffect, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Send, CheckCircle2, MessageCircle, Phone } from 'lucide-react'
import {
  BRAND,
  PHONE_REGEX,
  buildInquiryWhatsAppMessage,
  buildWhatsAppUrl,
} from '../../config/brand'
import { INQUIRY_SERVICE_OPTIONS } from '../../constants/services'

const TRAVELER_OPTIONS = [
  '1 Traveller',
  '2 Travellers',
  '3–4 Travellers (Family)',
  '5–8 Travellers (Group)',
  '9+ Travellers (Large Group)',
]

export default function InquiryForm({
  contextTitle = 'Travel Enquiry',
  defaultService = INQUIRY_SERVICE_OPTIONS[0],
  defaultDestination = '',
  defaultTravelDate = '',
  defaultTravelers = '2 Travellers',
  compact = false,
  onDone,
}) {
  const [whatsappUrl, setWhatsappUrl] = useState(null)
  const successLinkRef = useRef(null)

  useEffect(() => {
    if (whatsappUrl) {
      successLinkRef.current?.focus?.()
    }
  }, [whatsappUrl])

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: '',
      phone: '',
      service: defaultService || INQUIRY_SERVICE_OPTIONS[0],
      destination: defaultDestination || '',
      travelDate: defaultTravelDate || '',
      travelers: defaultTravelers || '2 Travellers',
      notes: '',
    },
  })

  // Re-populate the form whenever the modal opens with new pre-fill data
  useEffect(() => {
    setWhatsappUrl(null)
    reset({
      name: '',
      phone: '',
      service: defaultService || INQUIRY_SERVICE_OPTIONS[0],
      destination: defaultDestination || '',
      travelDate: defaultTravelDate || '',
      travelers: defaultTravelers || '2 Travellers',
      notes: '',
    })
  }, [defaultService, defaultDestination, defaultTravelDate, defaultTravelers, reset])

  // All submissions — both "Submit" and "WhatsApp" — go through this validated handler.
  const onSubmit = (data) => {
    const msg = buildInquiryWhatsAppMessage({
      contextTitle,
      name: data.name,
      phone: data.phone,
      service: data.service,
      destination: data.destination,
      travelDate: data.travelDate,
      travelers: data.travelers,
      notes: data.notes,
    })
    setWhatsappUrl(buildWhatsAppUrl(msg))
  }

  // ── Success screen ────────────────────────────────────────────────────────────
  if (whatsappUrl) {
    return (
      <div className="text-center py-8">
        <div className="w-16 h-16 rounded-full bg-green-500/15 text-green-600 flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 size={36} />
        </div>

        <h3 className="font-playfair text-2xl font-bold text-navy mb-2">
          Enquiry Ready to Send
        </h3>
        <p className="text-text-sec text-sm max-w-md mx-auto mb-6 leading-relaxed">
          Your enquiry details are prepared. Tap the button below to open WhatsApp — your message will be pre-filled and ready to send.
        </p>
        <p className="text-xs text-text-sec max-w-sm mx-auto mb-6 italic">
          You remain in control — please review the message and press <strong>Send</strong> inside WhatsApp to submit your enquiry.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            ref={successLinkRef}
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#25D366] text-navy rounded-lg font-inter font-bold text-xs hover:bg-[#1ebe59] transition-colors shadow-sm"
          >
            <MessageCircle size={15} />
            Continue to WhatsApp
          </a>

          <a
            href={BRAND.phoneHref}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-bg-light text-navy rounded-lg font-inter font-medium text-xs hover:bg-gray-200 transition-colors border border-gray-200"
          >
            <Phone size={14} className="text-gold-accessible" />
            Call {BRAND.phoneDisplay}
          </a>
        </div>

        <button
          type="button"
          onClick={() => {
            setWhatsappUrl(null)
            if (onDone) onDone()
          }}
          className="mt-4 text-xs text-text-sec hover:text-navy transition-colors underline underline-offset-2"
        >
          {onDone ? 'Close' : 'Submit another enquiry'}
        </button>
      </div>
    )
  }

  // ── Shared class strings ──────────────────────────────────────────────────────
  const inputBase =
    'w-full px-3.5 py-2.5 rounded-lg bg-bg-light border text-sm text-navy outline-none transition-all'
  const labelBase =
    'block font-inter text-[11px] font-semibold uppercase tracking-wider text-text-sec mb-1'
  const errorClass = 'text-[11px] text-red-600 mt-0.5 block'
  const fieldError = (field) =>
    `${inputBase} ${errors[field] ? 'border-red-500 focus:border-red-600' : 'border-gray-200 focus:border-gold'}`

  // ── Form ─────────────────────────────────────────────────────────────────────
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={`flex flex-col ${compact ? 'gap-3.5' : 'gap-4'}`}
      noValidate
    >
      {/* Row 1 — Name + Phone */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Name */}
        <div>
          <label htmlFor={`${contextTitle}-name`} className={labelBase}>
            Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id={`${contextTitle}-name`}
            type="text"
            autoComplete="name"
            {...register('name', {
              required: 'Full name is required',
              minLength: { value: 2, message: 'Name must be at least 2 characters' },
            })}
            placeholder="Your full name"
            className={fieldError('name')}
          />
          {errors.name && <span className={errorClass}>{errors.name.message}</span>}
        </div>

        {/* Phone */}
        <div>
          <label htmlFor={`${contextTitle}-phone`} className={labelBase}>
            WhatsApp / Phone <span className="text-red-600">*</span>
          </label>
          <input
            id={`${contextTitle}-phone`}
            type="tel"
            autoComplete="tel"
            {...register('phone', {
              required: 'Phone or WhatsApp number is required',
              pattern: {
                value: PHONE_REGEX,
                message: 'Enter a valid phone number (e.g. +971 56 913 1467)',
              },
            })}
            placeholder="+971 50 000 0000"
            className={fieldError('phone')}
          />
          {errors.phone && <span className={errorClass}>{errors.phone.message}</span>}
        </div>
      </div>

      {/* Row 2 — Service */}
      <div>
        <label htmlFor={`${contextTitle}-service`} className={labelBase}>
          Service Required <span className="text-red-600">*</span>
        </label>
        <select
          id={`${contextTitle}-service`}
          {...register('service', { required: 'Please select a service' })}
          className={fieldError('service')}
        >
          {INQUIRY_SERVICE_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        {errors.service && <span className={errorClass}>{errors.service.message}</span>}
      </div>

      {/* Row 3 — Destination + Travel Date + Travellers */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label htmlFor={`${contextTitle}-destination`} className={labelBase}>
            Destination
          </label>
          <input
            id={`${contextTitle}-destination`}
            type="text"
            {...register('destination')}
            placeholder="e.g. Oman, Qatar, Saudi Arabia, UAE…"
            className={`${inputBase} border-gray-200 focus:border-gold`}
          />
        </div>

        <div>
          <label htmlFor={`${contextTitle}-date`} className={labelBase}>
            Travel Date
          </label>
          <input
            id={`${contextTitle}-date`}
            type="date"
            {...register('travelDate')}
            className={`${inputBase} border-gray-200 focus:border-gold`}
          />
        </div>

        <div>
          <label htmlFor={`${contextTitle}-travelers`} className={labelBase}>
            Travellers
          </label>
          <select
            id={`${contextTitle}-travelers`}
            {...register('travelers')}
            className={`${inputBase} border-gray-200 focus:border-gold`}
          >
            {TRAVELER_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Row 4 — Notes */}
      <div>
        <label htmlFor={`${contextTitle}-notes`} className={labelBase}>
          Additional Requirements
        </label>
        <textarea
          id={`${contextTitle}-notes`}
          rows={compact ? 2 : 3}
          {...register('notes')}
          placeholder="Visa type, preferred departure city, hotel preferences, special requirements…"
          className={`${inputBase} border-gray-200 focus:border-gold resize-none`}
        />
      </div>

      {/* Submit */}
      <div className="pt-1">
        <button
          type="submit"
          className="w-full py-3.5 px-5 rounded-lg bg-gold hover:bg-gold-dark text-navy font-inter font-bold text-xs uppercase tracking-widest transition-all shadow-md flex items-center justify-center gap-2"
        >
          <Send size={14} />
          Prepare WhatsApp Enquiry
        </button>
        <p className="text-center text-[11px] text-text-sec mt-2.5">
          You will review your message before sending it on WhatsApp.
        </p>
      </div>
    </form>
  )
}
