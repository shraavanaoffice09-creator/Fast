export function formatDateTime(value: string) {
  const date = new Date(value);
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

export function toDatetimeLocal(value: string) {
  const date = new Date(value);
  const pad = (input: number) => input.toString().padStart(2, "0");
  const year = date.getFullYear();
  const month = pad(date.getMonth() + 1);
  const day = pad(date.getDate());
  const hours = pad(date.getHours());
  const minutes = pad(date.getMinutes());
  return `${year}-${month}-${day}T${hours}:${minutes}`;
}

export function parseVenues(input: string) {
  return input
    .split(/[\n,]/g)
    .map((venue) => venue.trim())
    .filter(Boolean);
}

export function formatVenues(venues: string[] | null) {
  if (!venues?.length) {
    return "";
  }

  return venues.join("\n");
}
