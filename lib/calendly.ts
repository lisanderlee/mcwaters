export function getCalendlyUrl(): string | null {
  const url = process.env.NEXT_PUBLIC_CALENDLY_URL;
  if (!url || url === "https://calendly.com/your-link") {
    return null;
  }
  return url;
}

export function getCalendlyEmbedUrl(): string | null {
  const url = getCalendlyUrl();
  if (!url) return null;
  return `${url}?hide_gdpr_banner=1&background_color=f8fafc&text_color=0f172a&primary_color=2563eb`;
}
