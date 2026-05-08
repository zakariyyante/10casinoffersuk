export function getImageUrl(filename: string | null | undefined): string {
  if (!filename) return "/placeholder.svg";
  if (filename.startsWith("http")) return filename;
  if (filename.startsWith("/")) return filename;
  
  // If it's a local file in public folder (like the ones user just added)
  // we should return it directly. 
  // The previous /images/ rewrite was for external MTD assets.
  return `/${filename}`;
}
