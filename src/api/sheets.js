const API_URL = import.meta.env.VITE_GAS_URL || '';

function postViaIframe(url, payload) {
  return new Promise((resolve) => {
    let iframe = document.querySelector('iframe[name="gs-iframe"]');
    if (!iframe) {
      iframe = document.createElement('iframe');
      iframe.name = 'gs-iframe';
      iframe.style.display = 'none';
      document.body.appendChild(iframe);
    }

    const form = document.createElement('form');
    form.method = 'POST';
    form.action = url;
    form.target = 'gs-iframe';
    form.style.display = 'none';

    Object.entries(payload).forEach(([key, value]) => {
      const input = document.createElement('input');
      input.type = 'hidden';
      input.name = key;
      input.value = value;
      form.appendChild(input);
    });

    document.body.appendChild(form);
    form.submit();

    setTimeout(() => {
      try { document.body.removeChild(form); } catch (e) { /* already removed */ }
      resolve({ status: 'ok' });
    }, 2000);
  });
}

export async function submitRSVP({ guestName, attendNhaTrai, attendNhaGai, guestCount, message }) {
  if (!API_URL) throw new Error('API URL chưa được cấu hình');

  return postViaIframe(API_URL, {
    type: 'rsvp',
    guestName,
    attendNhaTrai: attendNhaTrai ? 'Có' : 'Không',
    attendNhaGai: attendNhaGai ? 'Có' : 'Không',
    guestCount: String(guestCount || 1),
    message: message || '',
  });
}

export async function submitWish({ authorName, message }) {
  if (!API_URL) throw new Error('API URL chưa được cấu hình');

  return postViaIframe(API_URL, {
    type: 'guestbook',
    authorName,
    message,
  });
}

export async function getWishes() {
  if (!API_URL) return [];

  try {
    const res = await fetch(`${API_URL}?action=getWishes`);
    const data = await res.json();
    return data.entries || [];
  } catch {
    return [];
  }
}

export async function trackView() {
  if (!API_URL) return;

  try {
    await postViaIframe(API_URL, { type: 'visit' });
  } catch { /* ignore */ }
}
