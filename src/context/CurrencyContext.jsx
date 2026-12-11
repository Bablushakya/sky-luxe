import { createContext, useContext, useState, useEffect } from 'react'

export const CURRENCIES = {
  AED: { code: 'AED', symbol: 'AED', name: 'UAE Dirham', rate: 1.0 },
  USD: { code: 'USD', symbol: '$', name: 'US Dollar', rate: 0.272 },
  EUR: { code: 'EUR', symbol: '€', name: 'Euro', rate: 0.252 },
  GBP: { code: 'GBP', symbol: '£', name: 'British Pound', rate: 0.215 },
  SAR: { code: 'SAR', symbol: 'SAR', name: 'Saudi Riyal', rate: 1.02 },
  INR: { code: 'INR', symbol: '₹', name: 'Indian Rupee', rate: 22.8 },
}

const CurrencyContext = createContext({
  currency: 'AED',
  setCurrency: () => {},
  formatPrice: () => '',
  currencies: CURRENCIES,
})

export function CurrencyProvider({ children }) {
  const [currency, setCurrency] = useState(() => {
    try {
      return localStorage.getItem('zaharaway_currency') || 'AED'
    } catch {
      return 'AED'
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem('zaharaway_currency', currency)
    } catch {
      // storage disabled
    }
  }, [currency])

  const formatPrice = (aedAmount) => {
    if (!aedAmount && aedAmount !== 0) return ''
    // If input is string like "AED 2,499", parse the number
    let numeric = typeof aedAmount === 'number' 
      ? aedAmount 
      : parseFloat(String(aedAmount).replace(/[^0-9.]/g, ''))
    
    if (isNaN(numeric)) return String(aedAmount)

    const curr = CURRENCIES[currency] || CURRENCIES.AED
    const converted = Math.round(numeric * curr.rate)
    const formatted = converted.toLocaleString('en-US')

    if (currency === 'USD' || currency === 'GBP' || currency === 'EUR' || currency === 'INR') {
      return `${curr.symbol}${formatted}`
    }
    return `${curr.symbol} ${formatted}`
  }

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, formatPrice, currencies: CURRENCIES }}>
      {children}
    </CurrencyContext.Provider>
  )
}

export function useCurrency() {
  return useContext(CurrencyContext)
}
