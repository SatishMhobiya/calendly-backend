const SLOT_DURATION_MINUTES = 30;

/**
 * Generates time slots between startTime and endTime (HH:MM format).
 * Each slot is SLOT_DURATION_MINUTES long.
 * Returns array of HH:MM strings.
 */
function generateTimeSlots(startTime, endTime, duration = SLOT_DURATION_MINUTES) {
  const slots = [];
  const [startH, startM] = startTime.split(':').map(Number);
  const [endH, endM] = endTime.split(':').map(Number);

  let current = startH * 60 + startM;
  const end = endH * 60 + endM;

  while (current + duration <= end) {
    const h = Math.floor(current / 60);
    const m = current % 60;
    slots.push(`${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`);
    current += duration;
  }

  return slots;
}

module.exports = { generateTimeSlots, SLOT_DURATION_MINUTES };
