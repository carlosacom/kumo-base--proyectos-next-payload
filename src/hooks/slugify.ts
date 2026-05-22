export const slugify = (text: string): string => {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9-\u00f1\u00d1]+/g, '-')
    .replace(/^-+|-+$/g, '')
}
