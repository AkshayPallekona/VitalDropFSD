const KEYS = {
  DONORS:   'vitaldrop_donors',
  REQUESTS: 'vitaldrop_requests',
  FEEDBACK: 'vitaldrop_feedback',
};

function safeRead(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch { return []; }
}

function safeWrite(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch { return false; }
}

export const Storage = {
  getDonors:    ()       => safeRead(KEYS.DONORS),
  saveDonor:    (donor)  => {
    const list = safeRead(KEYS.DONORS);
    list.push(donor);
    return safeWrite(KEYS.DONORS, list);
  },
  getRequests:  ()       => safeRead(KEYS.REQUESTS),
  saveRequest:  (req)    => {
    const list = safeRead(KEYS.REQUESTS);
    list.push(req);
    return safeWrite(KEYS.REQUESTS, list);
  },
  updateRequest: (id, updates) => {
    const list = safeRead(KEYS.REQUESTS);
    const idx = list.findIndex(r => r.id === id);
    if (idx !== -1) { list[idx] = { ...list[idx], ...updates }; }
    return safeWrite(KEYS.REQUESTS, list);
  },
  deleteRequest: (id) => {
    const list = safeRead(KEYS.REQUESTS).filter(r => r.id !== id);
    return safeWrite(KEYS.REQUESTS, list);
  },
  deleteDonor:  (id) => {
    const list = safeRead(KEYS.DONORS).filter(d => d.id !== id);
    return safeWrite(KEYS.DONORS, list);
  },
  getFeedback:  ()       => safeRead(KEYS.FEEDBACK),
  saveFeedback: (item)   => {
    const list = safeRead(KEYS.FEEDBACK);
    list.push(item);
    return safeWrite(KEYS.FEEDBACK, list);
  },
};
