// tidbService.ts
const API_URL = "https://ap-northeast-1.data.tidbcloud.com/api/v1beta/app/dataapp-yuJeaFPq/endpoint";
const API_KEY = "G2HEH360:2b542f70-aea0-4355-ad4d-77e620ab8aec";

function getAuthHeader() {
  return "Basic " + btoa(API_KEY + ":");
}

// Fetch sleep data for a user
export async function getSleepData(userId: string) {
  const response = await fetch(`${API_URL}/sleep?user=${userId}`, {
    method: "GET",
    headers: {
      "Authorization": getAuthHeader(),
      "Content-Type": "application/json",
    },
  });
  return response.json();
}

// Add a new sleep entry
export async function addSleepEntry(entry: any) {
  const response = await fetch(`${API_URL}/sleep`, {
    method: "POST",
    headers: {
      "Authorization": getAuthHeader(),
      "Content-Type": "application/json",
    },
    body: JSON.stringify(entry),
  });
  return response.json();
}

// Update an existing sleep entry
export async function updateSleepEntry(entry: any) {
  const response = await fetch(`${API_URL}/sleep/${entry.id}`, {
    method: "PUT",
    headers: {
      "Authorization": getAuthHeader(),
      "Content-Type": "application/json",
    },
    body: JSON.stringify(entry),
  });
  return response.json();
}

// Delete a sleep entry
export async function deleteSleepEntry(id: string) {
  const response = await fetch(`${API_URL}/sleep/${id}`, {
    method: "DELETE",
    headers: {
      "Authorization": getAuthHeader(),
      "Content-Type": "application/json",
    },
  });
  return response.json();
}
