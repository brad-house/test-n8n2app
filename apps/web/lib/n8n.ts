export async function callWorkflow(webhookKey: string, payload: object) {
  const url = process.env[webhookKey];
  if (!url) throw new Error(`Missing env var: ${webhookKey}`);
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`n8n error: ${res.status}`);
  return res.json();
}
