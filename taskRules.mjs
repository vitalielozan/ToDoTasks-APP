export const limits = { taskName: [5, 100], taskDetails: [15, 1000] };
export const statuses = ['todo', 'inprogress', 'pending', 'completed'];

// Use the same calendar day on Render and in the browser.
export function today() {
  return new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Europe/Berlin',
  }).format(new Date());
}

export function validateTask(input, originalDate) {
  const errors = {};
  const data = {};
  for (const [key, [min, max]] of Object.entries(limits)) {
    const value = typeof input?.[key] === 'string' ? input[key].trim() : '';
    data[key] = value;
    const label = key === 'taskName' ? 'Task name' : 'Task details';
    if (!value) errors[key] = label + ' is required.';
    else if (value.length < min || value.length > max) {
      errors[key] = label + ' must contain ' + min + ' to ' + max + ' characters.';
    }
  }

  const raw = input?.dueDate;
  const day = typeof raw === 'string' ? raw.slice(0, 10) : '';
  const iso = day + 'T00:00:00.000Z';
  const date = new Date(iso);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || (raw !== day && raw !== iso) ||
      !Number.isFinite(date.getTime()) || date.toISOString() !== iso) {
    errors.dueDate = 'Enter a valid due date.';
  } else if (day !== originalDate && day < today()) {
    errors.dueDate = 'Choose today or a future date.';
  }
  data.dueDate = day;
  data.status = input?.status;
  if (!statuses.includes(data.status)) errors.status = 'Choose a valid status.';
  return { data, errors, isValid: Object.keys(errors).length === 0 };
}
