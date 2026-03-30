// api.js
const API_URL = import.meta.env.VITE_API_URL || 'https://vantage-ai-backend.vercel.app';

export async function analyzeResume(jobDescription, resumeFile) {
  const formData = new FormData();
  formData.append('jd', jobDescription);
  formData.append('resume', resumeFile);

  const response = await fetch(`${API_URL}/analyze`, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.detail || 'An error occurred during analysis');
  }

  return response.json();
}
