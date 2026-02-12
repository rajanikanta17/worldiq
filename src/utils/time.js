/**
 * Calculates the current time for a given UTC offset
 * @param {string} offset - Example: "UTC+05:30" or "UTC-04:00"
 * @returns {string} - Formatted time "HH:MM:SS"
 */
export const getTimeFromOffset = (offset) => {
  if (!offset) return "00:00:00";

  // Parse the offset (e.g., "+05:30")
  const sign = offset.includes('+') ? 1 : -1;
  const parts = offset.replace('UTC', '').replace('+', '').replace('-', '').split(':');
  
  const hoursOffset = parseInt(parts[0]) || 0;
  const minutesOffset = parseInt(parts[1]) || 0;

  // Get current UTC time
  const now = new Date();
  const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
  
  // Apply the offset
  const targetTime = new Date(utc + (sign * (hoursOffset * 3600000 + minutesOffset * 60000)));

  return targetTime.toLocaleTimeString('en-IN', {
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });
};

/**
 * Formats a date for the Travel List
 */
export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
};