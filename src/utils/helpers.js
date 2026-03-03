export const toId = (path) => path.replace(/^\//, '');

export const normalizeId = (s) => {
  return String(s || "")
    .trim()
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");
};
