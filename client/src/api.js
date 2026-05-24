const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export async function generateKitchen({ photo, style, facade, countertop }) {
  const formData = new FormData();
  formData.append('photo', photo);
  formData.append('style', style);
  formData.append('facade', facade);
  formData.append('countertop', countertop);

  const response = await fetch(`${API_URL}/api/generate`, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    const { error } = await response.json().catch(() => ({ error: response.statusText }));
    throw new Error(error || 'Request failed');
  }
  return response.json();
}
