function alphabetPosition(text) {
  return text
  .toLowerCase()
  .replace(/[^a-z]/g, "")
  .split("")
  .map(ch => ch.charCodeAt(0) - 96)
  .join(" ");
}