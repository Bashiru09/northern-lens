export function cn(...values) {
  return values.filter(Boolean).join(" ");
}

export function timeAgo(value) {
  return value;
}