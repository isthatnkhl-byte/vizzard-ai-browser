const HOST = 'vizzardbrowser.vercel.app';
const INDEXNOW_KEY = '550140a1716f0f65542d086b08a5c780';
const KEY_LOCATION = `https://${HOST}/${INDEXNOW_KEY}.txt`;
const URL_LIST = [`https://${HOST}/`];

async function submitIndexNow() {
  const payload = {
    host: HOST,
    key: INDEXNOW_KEY,
    keyLocation: KEY_LOCATION,
    urlList: URL_LIST,
  };

  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });

  const text = await res.text().catch(() => '');
  console.log(`IndexNow response: HTTP ${res.status}${text ? ` — ${text}` : ''}`);
  if (!res.ok) {
    process.exitCode = 1;
  }
}

submitIndexNow().catch((err) => {
  console.error('IndexNow submission failed:', err);
  process.exitCode = 1;
});
