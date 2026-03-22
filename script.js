/**
 * Skoop Display App Pattern: Data Fetch and Reveal
 */

// Fetch and parse data.json — must be exactly this fetch call
async function loadAppData() {
  try {
    const response = await fetch('data.json');
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Failed to load app data:', error);
    return null;
  }
}

// Initializing the app once the data is fetched
async function init() {
  const data = await loadAppData();
  if (!data) {
    // Basic fallback if data is missing — usually shouldn't happen
    document.documentElement.style.setProperty('--background-color', '#10181f');
    document.documentElement.style.setProperty('--text-color', '#ffffff');
    document.documentElement.style.setProperty('--primary-color', '#00b7af');
    document.getElementById('headline').textContent = 'Error Loading App';
    document.getElementById('app-container').classList.add('loaded');
    return;
  }

  // Extract sections from data.json
  const settings = data.sections?.app_settings || {};
  const content = data.sections?.content || {};

  // 1. Apply ALL data-driven styles BEFORE revealing
  // Reading from .value is required
  document.documentElement.style.setProperty('--background-color', settings.background_color?.value || '#10181f');
  document.documentElement.style.setProperty('--text-color', settings.text_color?.value || '#ffffff');
  document.documentElement.style.setProperty('--primary-color', settings.primary_color?.value || '#00b7af');

  // 2. Apply content
  // Reading from .value is required
  document.getElementById('headline').textContent = content.headline?.value || 'Hello World';
  document.getElementById('subtext').textContent = content.subtext?.value || '';

  // 3. Reveal the app — all styles and content are now applied
  // Using short delay ensures everything is rendered correctly
  setTimeout(() => {
    document.getElementById('app-container').classList.add('loaded');
  }, 100);
}

// Start the app when DOM is fully loaded
document.addEventListener('DOMContentLoaded', init);