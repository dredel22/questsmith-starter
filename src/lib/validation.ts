export function isLikelyImageUrl(url: string): boolean {
  try {
    const u = new URL(url);
    const path = u.pathname.toLowerCase();
    // basic check for common image extensions
    return /\.(png|jpg|jpeg|gif|webp)$/i.test(path);
  } catch {
    return false;
  }
}
