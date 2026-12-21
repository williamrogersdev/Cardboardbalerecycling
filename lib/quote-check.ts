// 1DB owns the widget, hostname validation and enforcement. Only the public key lives here.
const sitekey = '0x4AAAAAAGJMu7jsMQsZ4fR9';
const scriptURL = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

type Widget = {
  render: (element: HTMLElement, options: Record<string, unknown>) => string;
  remove: (id: string) => void;
};
const widget = () => (window as Window & { turnstile?: Widget }).turnstile;

let loading: Promise<void> | undefined;
function loadWidget(): Promise<void> {
  if (widget()) return Promise.resolve();
  if (!loading) {
    loading = new Promise<void>((resolve) => {
      const script = document.createElement('script');
      script.async = true;
      script.src = scriptURL;
      script.onload = () => resolve();
      script.onerror = () => {
        script.remove();
        loading = undefined;
        resolve();
      };
      document.head.appendChild(script);
    });
  }
  return loading;
}

// Start downloading only after a visitor interacts with a form.
if (typeof document !== 'undefined') {
  document.addEventListener('focusin', function warm(event) {
    if (event.target instanceof Element && event.target.closest('form')) {
      document.removeEventListener('focusin', warm);
      void loadWidget().catch(() => undefined);
    }
  });
}

async function freshToken(): Promise<string> {
  const box = document.createElement('div');
  box.style.cssText = 'position:fixed;bottom:12px;left:50%;transform:translateX(-50%);z-index:2147483647';
  let id: string | undefined;
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await new Promise<string>((resolve) => {
      // In report mode, content blockers or unavailable widgets must not lose a quote.
      timer = setTimeout(() => resolve(''), 8000);
      document.body.appendChild(box);
      loadWidget().then(() => {
        const api = widget();
        if (!api || !box.isConnected) return resolve('');
        id = api.render(box, {
          sitekey, appearance: 'interaction-only', retry: 'never',
          'response-field': false,
          callback: (token: string) => resolve(token),
          'error-callback': () => { resolve(''); return true; },
          'expired-callback': () => resolve(''),
          'timeout-callback': () => resolve(''),
        });
      }).catch(() => resolve(''));
    });
  } finally {
    clearTimeout(timer);
    try { if (id) widget()?.remove(id); } finally { box.remove(); }
  }
}

// Each retry keeps the submission id but obtains a new single-use token.
export async function postQuote(path: '/api/leads', init: RequestInit) {
  const headers = new Headers(init.headers);
  const token = await freshToken().catch(() => '');
  if (token) headers.set('X-1DB-Turnstile', token);
  return fetch(path, { ...init, headers });
}
