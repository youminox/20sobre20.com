"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface Msg {
  role: "user" | "assistant";
  content: string;
  options?: string[];
}

function getOrCreateVisitorId(): string {
  if (typeof window === "undefined") return "anon";
  const key = "v20_visitor_id";
  let id = window.localStorage.getItem(key);
  if (!id) {
    id = "v20-" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
    window.localStorage.setItem(key, id);
  }
  return id;
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<"chat" | "reserve">("chat");
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      content:
        "¡Hola! Soy El Parrillero IA de 20sobre20 (veinte sobre veinte) en Punta Hermosa. Te ayudo a elegir cortes según cuántas personas vienen y tu presupuesto, explicarte nuestra maduración seca de 21 días o Wagyu BMS 8-9, y reservar tu mesa por WhatsApp.",
      options: [
        "Armar cena para 4 personas con S/500",
        "¿Qué corte recomiendas para compartir?",
        "Ver horarios y cómo llegar a Punta Hermosa",
      ],
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);

  // Reservation lead state
  const [resName, setResName] = useState("");
  const [resGuests, setResGuests] = useState("2");
  const [resDate, setResDate] = useState("");
  const [resTime, setResTime] = useState("20:00");
  const [resOccasion, setResOccasion] = useState("Cena");
  const [resNotes, setResNotes] = useState("");
  const [resLoading, setResLoading] = useState(false);
  const [resWaUrl, setResWaUrl] = useState<string | null>(null);

  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    fetch(CHAT_ENDPOINT)
      .then((r) => r.json())
      .then((d) => {
        if (d?.ok && d?.config?.welcome_message) {
          setMessages((prev) =>
            prev.length === 1
              ? [{ ...prev[0], content: d.config.welcome_message }]
              : prev
          );
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, open, tab]);

  const sendMessage = async (text: string) => {
    const clean = text.trim();
    if (!clean || loading) return;
    setTab("chat");
    setMessages((prev) => [...prev, { role: "user", content: clean }]);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          session_id: sessionId,
          visitor_id: getOrCreateVisitorId(),
          page_url: window.location.href,
          message: clean,
        }),
      });
      const data = await res.json();
      if (data?.session_id) setSessionId(data.session_id);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            data?.reply ||
            "Puedes revisar nuestra carta completa en /carta/ o escribirnos por WhatsApp al +51 980 930 321.",
          options: Array.isArray(data?.suggested_options) ? data.suggested_options : undefined,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Hubo un problema de conexión momentáneo. Puedes reservar directo por WhatsApp al +51 980 930 321 o intentar de nuevo.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const handler = (e: Event) => {
      const prompt = (e as CustomEvent<{ prompt?: string }>).detail?.prompt || "";
      setOpen(true);
      setTab("chat");
      if (prompt) {
        sendMessage(prompt);
      }
    };
    window.addEventListener(OPEN_CHAT_EVENT, handler);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionId]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleReserveSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!resName.trim() || resLoading) return;
    setResLoading(true);
    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "save_lead",
          session_id: sessionId,
          visitor_id: getOrCreateVisitorId(),
          customer_name: resName.trim(),
          guests_count: Number(resGuests) || 2,
          reservation_date: resDate,
          reservation_time: resTime,
          occasion: resOccasion,
          notes: resNotes.trim(),
        }),
      });
      const json = await res.json();
      if (json?.ok && json.whatsapp_url) {
        setResWaUrl(json.whatsapp_url);
        window.open(json.whatsapp_url, "_blank", "noopener,noreferrer");
      }
    } finally {
      setResLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {open && (
        <div className="mb-3 flex h-[540px] w-[355px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-3xl border border-[#b9803a]/35 bg-[#120e0c] text-[#efe3cf] shadow-[0_24px_70px_rgba(0,0,0,0.75)]">
          {/* Header */}
          <div className="bg-[#6b1a2c] px-4 py-3.5 text-[#efe3cf]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0c0b0b]/40 text-sm">
                  🔥
                </span>
                <div>
                  <p className="font-editorial text-sm font-bold leading-tight">
                    El Parrillero IA · 20sobre20
                  </p>
                  <p className="font-mono text-[10px] text-[#efe3cf]/80">
                    Sommelier de carnes y reservas
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Cerrar chat"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-black/25 text-xs hover:bg-black/45 cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Dual Tabs: Chat IA | Reservar Mesa */}
            <div className="mt-3 grid grid-cols-2 gap-1.5 rounded-xl bg-black/25 p-1 text-[11px] font-bold">
              <button
                type="button"
                onClick={() => setTab("chat")}
                className={`rounded-lg py-1.5 transition-colors cursor-pointer ${
                  tab === "chat" ? "bg-[#efe3cf] text-[#16120f]" : "text-[#efe3cf]/80"
                }`}
              >
                ✨ Chat IA
              </button>
              <button
                type="button"
                onClick={() => setTab("reserve")}
                className={`rounded-lg py-1.5 transition-colors cursor-pointer ${
                  tab === "reserve" ? "bg-[#efe3cf] text-[#16120f]" : "text-[#efe3cf]/80"
                }`}
              >
                🍽️ Reservar Mesa
              </button>
            </div>
          </div>

          {tab === "chat" ? (
            <>
              <div ref={listRef} className="flex-1 overflow-y-auto p-4 space-y-3">
                {messages.map((m, i) => (
                  <div key={i} className="space-y-2">
                    <div
                      className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-wrap ${
                        m.role === "user"
                          ? "ml-auto rounded-br-sm bg-[#6b1a2c] text-[#efe3cf]"
                          : "rounded-bl-sm border border-[#efe3cf]/12 bg-[#1c1613] text-[#efe3cf]/92"
                      }`}
                    >
                      {m.content}
                    </div>
                    {m.role === "assistant" && m.options && i === messages.length - 1 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {m.options.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => sendMessage(opt)}
                            className="rounded-full border border-[#b9803a]/40 bg-[#1a1411] px-2.5 py-1 text-[10px] font-semibold text-[#e09a43] hover:bg-[#b9803a]/20 cursor-pointer"
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                {loading && (
                  <div className="inline-block rounded-2xl border border-[#efe3cf]/12 bg-[#1c1613] px-3.5 py-2 text-xs text-[#958a80]">
                    Consultando la carta y brasas...
                  </div>
                )}
              </div>

              <form
                onSubmit={handleSubmit}
                className="flex gap-2 border-t border-[#efe3cf]/12 bg-[#0e0b0a] p-3"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Pregunta por cortes, precios o términos..."
                  className="flex-1 rounded-xl border border-[#efe3cf]/18 bg-[#181310] px-3 py-2 text-xs text-[#efe3cf] placeholder:text-[#7c7168] focus:border-[#b9803a] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  className="rounded-xl bg-[#b9803a] px-3.5 py-2 text-xs font-bold text-[#120d0b] hover:bg-[#e09a43] disabled:opacity-50 cursor-pointer"
                >
                  Enviar
                </button>
              </form>
            </>
          ) : (
            <form onSubmit={handleReserveSubmit} className="flex-1 overflow-y-auto p-4 space-y-3 text-xs">
              <p className="text-[#a89d92]">
                Completa los datos para registrar tu solicitud y abrir WhatsApp prellenado con el
                equipo de 20sobre20 en Punta Hermosa.
              </p>
              <input
                type="text"
                required
                value={resName}
                onChange={(e) => setResName(e.target.value)}
                placeholder="Tu nombre completo *"
                className="w-full rounded-xl border border-[#efe3cf]/18 bg-[#1a1512] px-3 py-2.5 text-[#efe3cf] placeholder:text-[#7c7168]"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  min={1}
                  max={40}
                  value={resGuests}
                  onChange={(e) => setResGuests(e.target.value)}
                  placeholder="Personas"
                  className="rounded-xl border border-[#efe3cf]/18 bg-[#1a1512] px-3 py-2 text-[#efe3cf]"
                />
                <input
                  type="date"
                  value={resDate}
                  onChange={(e) => setResDate(e.target.value)}
                  className="rounded-xl border border-[#efe3cf]/18 bg-[#1a1512] px-3 py-2 text-[#efe3cf]"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="time"
                  value={resTime}
                  onChange={(e) => setResTime(e.target.value)}
                  className="rounded-xl border border-[#efe3cf]/18 bg-[#1a1512] px-3 py-2 text-[#efe3cf]"
                />
                <input
                  type="text"
                  value={resOccasion}
                  onChange={(e) => setResOccasion(e.target.value)}
                  placeholder="Ocasión"
                  className="rounded-xl border border-[#efe3cf]/18 bg-[#1a1512] px-3 py-2 text-[#efe3cf]"
                />
              </div>
              <textarea
                rows={2}
                value={resNotes}
                onChange={(e) => setResNotes(e.target.value)}
                placeholder="¿Algún corte especial (Tomahawk / Wagyu) o alergia?"
                className="w-full rounded-xl border border-[#efe3cf]/18 bg-[#1a1512] px-3 py-2 text-[#efe3cf] placeholder:text-[#7c7168]"
              />
              <button
                type="submit"
                disabled={resLoading}
                className="w-full rounded-xl bg-[#efe3cf] py-2.5 font-bold text-[#16120f] hover:bg-white cursor-pointer"
              >
                {resLoading ? "Registrando..." : "Enviar reserva por WhatsApp →"}
              </button>
              {resWaUrl && (
                <a
                  href={resWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center font-bold text-emerald-400 underline"
                >
                  ✓ Solicitud guardada · Abrir WhatsApp
                </a>
              )}
            </form>
          )}
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Abrir El Parrillero IA"
        className="group inline-flex items-center gap-2.5 rounded-full border border-[#b9803a]/70 bg-[#6b1a2c] px-4 py-3 text-xs font-bold text-[#efe3cf] shadow-[0_12px_35px_rgba(0,0,0,0.65)] transition-transform hover:scale-105 cursor-pointer"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#e09a43] text-xs text-[#120d0b]">
          🔥
        </span>
        <span>{open ? "Cerrar IA" : "El Parrillero IA"}</span>
      </button>
    </div>
  );
}
