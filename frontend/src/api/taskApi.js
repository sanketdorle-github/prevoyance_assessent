const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

/**
 * Custom error carrying the parsed API error payload, so callers can show
 * field-level validation messages instead of a generic "request failed".
 */
export class ApiError extends Error {
  constructor(message, { status, errors } = {}) {
    super(message);
    this.status = status;
    this.errors = errors || null;
  }
}

/**
 * Shared fetch wrapper. Every backend response follows { success, message, data, meta? }
 * or { success, message, errors? } on failure — this unwraps that envelope consistently.
 */
async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    });
  } catch (networkErr) {
    // fetch throws only on network-level failures (server down, CORS, offline)
    throw new ApiError('Could not reach the server. Please check your connection and try again.');
  }

  let body;
  try {
    body = await response.json();
  } catch {
    throw new ApiError('Received an unexpected response from the server.');
  }

  if (!response.ok || !body.success) {
    throw new ApiError(body.message || 'Something went wrong.', {
      status: response.status,
      errors: body.errors,
    });
  }

  return body; // { success, message, data, meta? }
}

export const taskApi = {
  /**
   * List tasks with pagination, filtering, and search.
   * params: { page, limit, status, priority, search }
   */
  list(params = {}) {
    const query = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        query.set(key, value);
      }
    });
    const qs = query.toString();
    return request(`/tasks${qs ? `?${qs}` : ''}`);
  },

  getById(id) {
    return request(`/tasks/${id}`);
  },

  create(payload) {
    return request('/tasks', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  update(id, payload) {
    return request(`/tasks/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
  },

  remove(id) {
    return request(`/tasks/${id}`, {
      method: 'DELETE',
    });
  },

  getStats() {
    return request('/tasks/stats');
  },

  bulkDelete(ids) {
    return request('/tasks/bulk-delete', {
      method: 'POST',
      body: JSON.stringify({ ids }),
    });
  },
};

