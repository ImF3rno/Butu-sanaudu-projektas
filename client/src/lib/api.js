const base = ''

async function request(method, url, body, headers) {
  const res = await fetch(base + url, {
    method,
    headers: {
      'Content-Type': 'application/json',
      Authorization: (localStorage.getItem('auth_token') ? `Bearer ${localStorage.getItem('auth_token')}` : ''),
      ...(headers || {})
    },
    body: body ? JSON.stringify(body) : undefined,
  })
  const data = await res.json().catch(()=> ({}))
  if (!res.ok) throw data || { error: 'Request failed' }
  return data
}

export const api = {
  get: (u,h) => request('GET', u, null, h),
  post: (u,b,h) => request('POST', u, b, h),
  put: (u,b,h) => request('PUT', u, b, h),
  del: (u,h) => request('DELETE', u, null, h),
}
