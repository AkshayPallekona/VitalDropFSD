export const sleep = ms => new Promise(r => setTimeout(r, ms));

export function formatDate(isoString) {
  return new Date(isoString).toLocaleDateString('en-IN', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  });
}

export function timeAgo(isoString) {
  const diff = Date.now() - new Date(isoString).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1)   return 'just now';
  if (mins < 60)  return `${mins} minute${mins>1?'s':''} ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24)   return `${hrs} hour${hrs>1?'s':''} ago`;
  const days = Math.floor(hrs / 24);
  if (days < 30)  return `${days} day${days>1?'s':''} ago`;
  const months = Math.floor(days / 30);
  return `${months} month${months>1?'s':''} ago`;
}

export function truncate(str, maxLength) {
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength).trim() + '…';
}

export function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

export function getBloodGroupClass(group) {
  if (!group) return '';
  if (group.startsWith('A') && !group.startsWith('AB')) return 'blood-a';
  if (group.startsWith('B')) return 'blood-b';
  if (group.startsWith('AB')) return 'blood-ab';
  if (group.startsWith('O')) return 'blood-o';
  return '';
}

export function getInitials(name) {
  return name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();
}

export function uid() {
  return crypto.randomUUID
    ? crypto.randomUUID()
    : Math.random().toString(36).slice(2, 11);
}
