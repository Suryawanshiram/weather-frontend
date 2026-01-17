const BASE_URL = import.meta.env.VITE_BASE_URL;

async function safeJson(res) {
  try {
    return await res.json();
  } catch {
    return null;
  }
}

export async function fetchWeather(params) {
  const qs = new URLSearchParams(params).toString();
  const res = await fetch(`${BASE_URL}/weather?${qs}`);

  if (!res.ok) {
    const data = await safeJson(res);

    throw new Error(data?.error || data?.message || "City not found");
  }

  return res.json();
}

export async function fetchForecast(params) {
  const qs = new URLSearchParams(params).toString();
  const res = await fetch(`${BASE_URL}/forecast?${qs}`);

  if (!res.ok) {
    const data = await safeJson(res);

    throw new Error(data?.error || data?.message || "Forecast not available");
  }

  return res.json();
}
