// Use Vite environment variables (import.meta.env). If you're running locally, set
// VITE_CLIQ_BOT_URL and VITE_CLIQ_AUTH_TOKEN in a .env file at the project root.
const CLIQ_BOT_URL = import.meta.env.VITE_CLIQ_BOT_URL || '';
const CLIQ_AUTH_TOKEN = import.meta.env.VITE_CLIQ_AUTH_TOKEN || '';

export const sendMessageToCliq = async (message) => {
  try {
    const response = await fetch(CLIQ_BOT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${CLIQ_AUTH_TOKEN}`
      },
      body: JSON.stringify({ text: message })
    });
    return await response.json();
  } catch (error) {
    console.error('Cliq bot error:', error);
    throw error;
  }
};