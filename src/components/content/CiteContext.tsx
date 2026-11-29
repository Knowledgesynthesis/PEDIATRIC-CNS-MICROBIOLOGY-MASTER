import { createContext, useContext } from 'react'

/** Maps reference id → display number within the current page. */
export const CiteContext = createContext<Map<string, number>>(new Map())
export const useCiteNumbers = () => useContext(CiteContext)
