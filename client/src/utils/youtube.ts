const videoIdPattern = /^[A-Za-z0-9_-]{11}$/;

export function getYouTubeVideoId(value: string): string | null {
  const input = value.trim();
  if (videoIdPattern.test(input)) return input;

  try {
    const url = new URL(input);
    const host = url.hostname.replace(/^www\./, "");
    let videoId: string | null = null;

    if (host === "youtu.be") {
      videoId = url.pathname.split("/").filter(Boolean)[0] ?? null;
    } else if (
      host === "youtube.com" ||
      host === "m.youtube.com" ||
      host === "youtube-nocookie.com"
    ) {
      if (url.pathname === "/watch") {
        videoId = url.searchParams.get("v");
      } else if (/^\/(embed|shorts)\//.test(url.pathname)) {
        videoId = url.pathname.split("/")[2] ?? null;
      }
    }

    return videoId && videoIdPattern.test(videoId) ? videoId : null;
  } catch {
    return null;
  }
}
