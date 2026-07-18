const Back_Url =import.meta.env.VITE_API_URL
export default async function apiFetch(endpoint, options = {}) {
    const url = `${Back_Url}${endpoint}`
  let response = await fetch(url, {
    ...options,
    credentials: "include",
  });

  if (response.status === 401) {
    const refreshResponse = await fetch(
      `${Back_Url}/api/v1/auth/refresh-token`,
      {
        method: "POST",
        credentials: "include",
      }
    );

    if (refreshResponse.ok) {
      response = await fetch(url, {
        ...options,
        credentials: "include",
      });
    } else {
      window.location.href = "/";
      return;
    }
  }

  return response;
}