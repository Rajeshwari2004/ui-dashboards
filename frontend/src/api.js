// central api base
export const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000'
export const PRODUCTS_URL = API_BASE + '/get-products'
export const PEOPLE_URL = API_BASE + '/get-people-list'
