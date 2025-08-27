'use client'

import { createContext, useContext, useState, ReactNode } from 'react'
import AppointmentModal from '@/components/ui/appointment-modal'

interface AppointmentModalContextType {
  isOpen: boolean
  openModal: () => void
  closeModal: () => void
}

const AppointmentModalContext = createContext<AppointmentModalContextType | undefined>(undefined)

export function AppointmentModalProvider({ 
  children, 
  locale = 'en' 
}: { 
  children: ReactNode
  locale?: string 
}) {
  const [isOpen, setIsOpen] = useState(false)

  const openModal = () => setIsOpen(true)
  const closeModal = () => setIsOpen(false)

  return (
    <AppointmentModalContext.Provider value={{ isOpen, openModal, closeModal }}>
      {children}
      <AppointmentModal 
        isOpen={isOpen} 
        onClose={closeModal} 
        locale={locale}
      />
    </AppointmentModalContext.Provider>
  )
}

export function useAppointmentModal() {
  const context = useContext(AppointmentModalContext)
  if (context === undefined) {
    throw new Error('useAppointmentModal must be used within an AppointmentModalProvider')
  }
  return context
}