let apiRoot = ''
if (process.env.BUILD_MODE === 'dev') {
  apiRoot = import.meta.env.VITE_API_DEV || 'http://localhost:3000'
}
if (process.env.BUILD_MODE === 'production') {
  apiRoot = import.meta.env.VITE_URL_PRODUC || 'https://trello.ngotuanviet.id.vn'
  if (apiRoot && !apiRoot.startsWith('http://') && !apiRoot.startsWith('https://')) {
    apiRoot = `https://${apiRoot}`
  }
}
export const DEFAULT_PAGE = 1
export const DEFAULT_ITEMS_PER_PAGE = 12
export const API_ROOT = apiRoot

export const CARD_MEMBER_ACTIONS = {
  ADD: 'ADD',
  REMOVE: 'REMOVE'
}
