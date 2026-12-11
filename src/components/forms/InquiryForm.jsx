import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Send, CheckCircle2, MessageCircle } from 'lucide-react'
import { BRAND, buildInquiryWhatsAppMessage, buildWhatsAppUrl } from '../../config/brand'
import { INQUIRY_SERVICE_OPTIONS } from '../../constants/services'

const TRAVELER_OPTIONS = [
  '1 Traveler',
  '2 Travelers',
  '3–4 Travelers (Family)',
  '5–8 Travelers (Group)',
  '9+ Travelers (Large Group)',
]

export default function InquiryForm({
  contextTitle = 'Travel Inquiry',
  defaultService = INQUIRY_SERVICE_OPTIONS[0],
  defaultDestination = '',
  defaultTravelDate = '',
  defaultTravelers = '2 Travelers',
  compact = false,
  onDone,
}) {
  const [submittedData, setSubmittedData] = useState(null)

  const {
    register,
    handleSubmit,
    reset,
    getValues,
    trigger,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      service: defaultService || INQUIRY_SERVICE_OPTIONS[0],
      destination: defaultDestination || '',
      travelDate: defaultTravelDate || '',
      travelers: defaultTravelers || '2 Travelers',
      notes: '',
    },
  })

  useEffect(() => {
    reset({
      name: '',
      email: '',
      phone: '',
      service: defaultService || INQUIRY_SERVICE_OPTIONS[0],
      destination: defaultDestination || '',
      travelDate: defaultTravelDate || '',
      travelers: defaultTravelers || '2 Travelers',
      notes: '',
    })
  }, [defaultService, defaultDestination, defaultTravelDate, defaultTravelers, reset])

  const onSubmit = (data) => {
    setSubmittedData(data)
  }

  const handleWhatsAppDirect = async () => {
    const valid = await trigger(['name', 'email', 'phone'])
    const values = getValues()
    if (!valid && !values.name && !values.phone) {
      return
    }
    const msg = buildInquiryWhatsAppMessage({
      contextTitle,
      ...values,
    })
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer')
  }

  if (submittedData) {
    const whatsappHref = buildWhatsAppUrl(
      buildInquiryWhatsAppMessage({
        contextTitle,
        ...submittedData,
      }),
    )

    return (
      <div className="text-center py-8">
        <div className="w-16 h-16 rounded-full bg-green-500/15 text-green-600 flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 size={36} />
        </div>
        <h4 className="font-playfair text-2xl font-bold text-navy mb-2">
          Inquiry Prepared
        </h4>
        <p className="text-text-sec text-sm max-w-md mx-auto mb-6 leading-relaxed">
          Thank you, <strong>{submittedData.name || 'Valued Guest'}</strong>. Send your inquiry details directly to our {BRAND.shortName} travel desk on WhatsApp for immediate assistance, or call us at{' '}
          <a href={BRAND.phoneHref} className="text-navy font-semibold hover:text-gold">
            {BRAND.phoneDisplay}
          </a>.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#25D366] text-white rounded-lg font-inter font-semibold text-xs hover:bg-[#1ebe59] transition-colors shadow-sm"
          >
            <MessageCircle size={15} />
            Send Details via WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmittedData(null)
              if (onDone) onDone()
            }}
            className="px-5 py-3 bg-bg-light text-navy rounded-lg font-inter font-medium text-xs hover:bg-gray-200 transition-colors"
          >
            {onDone ? 'Close' : 'Submit Another Request'}
          </button>
        </div>
      </div>
    )
  }

  const inputBase =
    'w-full px-3.5 py-2.5 rounded-lg bg-bg-light border text-sm text-navy outline-none transition-all'
  const labelBase =
    'block font-inter text-[11px] font-semibold uppercase tracking-wider text-text-sec mb-1'

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={`flex flex-col ${compact ? 'gap-3.5' : 'gap-4'}`} noValidate>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`${contextTitle}-name`} className={labelBase}>
            Full Name *
          </label>
          <input
            id={`${contextTitle}-name`}
            type="text"
            {...register('name', { required: 'Full name is required' })}
            placeholder="Your full name"
            className={`${inputBase} ${errors.name ? 'border-red-400' : 'border-gray-200 focus:border-gold'}`}
          />
          {errors.name && <span className="text-[11px] text-red-500 mt-0.5 block">{errors.name.message}</span>}
        </div>

        <div>
          <label htmlFor={`${contextTitle}-email`} className={labelBase}>
            Email Address *
          </label>
          <input
            id={`${contextTitle}-email`}
            type="email"
            {...register('email', {
              required: 'Email address is required',
              pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email address' },
            })}
            placeholder="your@email.com"
            className={`${inputBase} ${errors.email ? 'border-red-400' : 'border-gray-200 focus:border-gold'}`}
          />
          {errors.email && <span className="text-[11px] text-red-500 mt-0.5 block">{errors.email.message}</span>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`${contextTitle}-phone`} className={labelBase}>
            WhatsApp / Phone Number *
          </label>
          <input
            id={`${contextTitle}-phone`}
            type="tel"
            {...register('phone', { required: 'Phone or WhatsApp number is required' })}
            placeholder="+971 50 000 0000"
            className={`${inputBase} ${errors.phone ? 'border-red-400' : 'border-gray-200 focus:border-gold'}`}
          />
          {errors.phone && <span className="text-[11px] text-red-500 mt-0.5 block">{errors.phone.message}</span>}
        </div>

        <div>
          <label htmlFor={`${contextTitle}-service`} className={labelBase}>
            Service Required *
          </label>
          <select
            id={`${contextTitle}-service`}
            {...register('service', { required: true })}
            className={`${inputBase} border-gray-200 focus:border-gold`}
          >
            {INQUIRY_SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label htmlFor={`${contextTitle}-destination`} className={labelBase}>
            Destination
          </label>
          <input
            id={`${contextTitle}-destination`}
            type="text"
            {...register('destination')}
            placeholder="e.g. Saudi Arabia, Turkey..."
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
            Number of Travelers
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

      <div>
        <label htmlFor={`${contextTitle}-notes`} className={labelBase}>
          Additional Requirements
        </label>
        <textarea
          id={`${contextTitle}-notes`}
          rows={compact ? 2 : 3}
          {...register('notes')}
          placeholder="Share visa type, preferred departure city in UAE, hotel preferences, or any special requirements..."
          className={`${inputBase} border-gray-200 focus:border-gold resize-none`}
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-3 pt-1">
        <button
          type="submit"
          className="flex-1 py-3.5 px-5 rounded-lg bg-gold hover:bg-gold-dark text-navy font-inter font-bold text-xs uppercase tracking-widest transition-all shadow-md flex items-center justify-center gap-2"
        >
          <Send size={14} />
          Submit Inquiry
        </button>

        <button
          type="button"
          onClick={handleWhatsAppDirect}
          className="py-3.5 px-5 rounded-lg bg-[#25D366] hover:bg-[#1ebe59] text-white font-inter font-bold text-xs uppercase tracking-wider transition-all shadow-sm flex items-center justify-center gap-2"
        >
          <MessageCircle size={15} />
          Inquire via WhatsApp
        </button>
      </div>
    </form>
  )
}
