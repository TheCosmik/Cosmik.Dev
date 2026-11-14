// Calendar API calls. Errors carry the server's message so the UI can show it.

async function request(method, path, body) {
  const res = await fetch(`/api/calendar${path}`, {
    method,
    headers: body !== undefined ? { 'Content-Type': 'application/json' } : undefined,
    body: body !== undefined ? JSON.stringify(body) : undefined
  });
  let data = null;
  try {
    data = await res.json();
  } catch {
    data = null;
  }
  if (!res.ok) {
    const err = new Error((data && data.message) || (res.status === 401 ? 'You have been signed out. Reload and sign in again.' : 'Something went wrong. Try again.'));
    err.status = res.status;
    err.code = data && data.error;
    throw err;
  }
  return data;
}

const query = (params) => new URLSearchParams(params).toString();

export const api = {
  bootstrap: () => request('GET', '/bootstrap'),
  events: (from, to) => request('GET', `/events?${query({ from, to })}`).then((d) => d.occurrences),
  search: (q) => request('GET', `/search?${query({ q })}`).then((d) => d.results),
  feeds: () => request('GET', '/feeds'),
  create: (fields) => request('POST', '/event/create', { fields }),
  update: (payload) => request('POST', '/event/update', payload),
  remove: (payload) => request('POST', '/event/delete', payload),
  undo: (token) => request('POST', '/undo', { token }),
  createCalendar: (payload) => request('POST', '/calendars/create', payload),
  updateCalendar: (payload) => request('POST', '/calendars/update', payload),
  deleteCalendar: (id) => request('POST', '/calendars/delete', { id }),
  setTimeZone: (tz) => request('POST', '/settings', { tz }),
  testReminder: () => request('POST', '/reminders/test', {})
};
