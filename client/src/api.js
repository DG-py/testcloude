const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export async function generateKitchen({ photo, facade, countertop, style }) {
  const formData = new FormData();
  formData.append('photo', photo);
  formData.append('facade', facade);
  formData.append('countertop', countertop);
  formData.append('style', style);

  const res = await fetch(`${API_URL}/api/generate`, {
    method: 'POST',
    body: formData,
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed (${res.status})`);
  }
  return res.json();
}
