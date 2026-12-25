import { createContext, useContext, useState, useCallback } from 'react'
import { useBodyScrollLock } from '../hooks/useBodyScrollLock'

const ModalContext = createContext({
  isOpen: false,
  modalData: null,
  openModal: () => {},
  closeModal: () => {},
})

export function ModalProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false)
  const [modalData, setModalData] = useState(null)

  useBodyScrollLock(isOpen)

  const openModal = useCallback((data = {}) => {
    setModalData(data)
    setIsOpen(true)
  }, [])

  const closeModal = useCallback(() => {
    setIsOpen(false)
    setModalData(null)
  }, [])

  return (
    <ModalContext.Provider value={{ isOpen, modalData, openModal, closeModal }}>
      {children}
    </ModalContext.Provider>
  )
}

export function useInquiryModal() {
  return useContext(ModalContext)
}
