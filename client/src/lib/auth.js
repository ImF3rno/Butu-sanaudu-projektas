export function getToken(){ return localStorage.getItem('auth_token') || '' }
export function setAuth({ token, user }){ localStorage.setItem('auth_token', token); localStorage.setItem('auth_user', JSON.stringify(user||{})) }
export function clearAuth(){ localStorage.removeItem('auth_token'); localStorage.removeItem('auth_user') }
export function getUser(){ try { return JSON.parse(localStorage.getItem('auth_user')||'{}') } catch { return {} } }
export function isAuthed(){ return !!getToken() }
