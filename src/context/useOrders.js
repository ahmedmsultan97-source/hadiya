import { useContext } from 'react'
import { OrdersContext } from './OrdersContextObject'

export function useOrders() {
  const ctx = useContext(OrdersContext)
  if (!ctx) throw new Error('useOrders must be used inside OrdersProvider')
  return ctx
}
