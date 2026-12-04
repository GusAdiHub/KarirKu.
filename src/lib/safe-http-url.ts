export function safeHttpUrl(input: string) {
  if (!/^https?:\/\//i.test(input)) return null;
  try {
    const url = new URL(input);
    return url.username || url.password ? null : url.href;
  } catch {
    return null;
  }
}
