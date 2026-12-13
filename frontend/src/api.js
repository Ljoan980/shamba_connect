export const API_BASE = "https://shamba_connect.onrender.com";

export function formatKsh(value) {
  const amount = Number(value);
  if (Number.isNaN(amount)) return "KSh 0";
  const whole = Number.isInteger(amount);
  return `KSh ${amount.toLocaleString("en-KE", {
    minimumFractionDigits: whole ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}

function flattenErrors(payload) {
  if (!payload || typeof payload !== "object") {
    return "Something went wrong. Try again.";
  }
  if (typeof payload.detail === "string") return payload.detail;
  const lines = [];
  Object.entries(payload).forEach(([key, value]) => {
    const text = Array.isArray(value) ? value.join(" ") : String(value);
    lines.push(key === "non_field_errors" ? text : text);
  });
  return lines.join(" ") || "Check the form and try again.";
}

async function parseResponse(response) {
  const text = await response.text();
  let data = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = { detail: text };
    }
  }
  if (!response.ok) {
    const error = new Error(flattenErrors(data));
    error.payload = data;
    throw error;
  }
  return data;
}

export async function fetchProducts() {
  let response;
  try {
    response = await fetch(`${API_BASE}/api/products/`);
  } catch {
    throw new Error(
      "Cannot reach the Shamba API at 127.0.0.1:8000. Start the Django server, then refresh."
    );
  }
  const data = await parseResponse(response);
  return Array.isArray(data) ? data : data.results || [];
}

export async function createProduct(formData) {
  let response;
  try {
    response = await fetch(`${API_BASE}/api/products/`, {
      method: "POST",
      body: formData,
    });
  } catch {
    throw new Error(
      "Cannot reach the Shamba API at 127.0.0.1:8000. Start the Django server and try again."
    );
  }
  return parseResponse(response);
}

export async function createOrder(payload) {
  let response;
  try {
    response = await fetch(`${API_BASE}/api/orders/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new Error(
      "Cannot reach the Shamba API at 127.0.0.1:8000. Start the Django server and try again."
    );
  }
  return parseResponse(response);
}
