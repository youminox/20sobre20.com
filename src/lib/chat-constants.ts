export const CHAT_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/veintesobreveinte-chat";

export const OPEN_CHAT_EVENT = "v20-open-chat";
export const GRILL_FLARE_EVENT = "v20-grill-flare";

export function openChat(initialPrompt?: string, tab: "chat" | "reserve" = "chat") {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent(OPEN_CHAT_EVENT, {
      detail: { prompt: initialPrompt || "", tab },
    })
  );
}

export function emitGrillFlare() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(GRILL_FLARE_EVENT));
}
