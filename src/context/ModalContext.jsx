import { createContext, useContext, useState } from 'react'

const ModalContext = createContext({
  isOpen: false,
  modalData: null,
  openModal: () => {},
  closeModal: () => {},
})

export function ModalProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false)
  const [modalData, setModalData] = useState(null)

  const openModal = (data = {}) => {
    setModalData(data)
    setIsOpen(true)
    if (typeof document !== 'undefined') {
      document.body.style.overflow = 'hidden'
    }
  }

  const closeModal = () => {
    setIsOpen(false)
    setModalData(null)
    if (typeof document !== 'undefined') {
      document.body.style.overflow = ''
    }
  }

  return (
    <ModalContext.Provider value={{ isOpen, modalData, openModal, closeModal }}>
      {children}
    </ModalContext.Provider>
  )
}

export function useInquiryModal() {
  return useContext(ModalContext)
}
