"use client";

import { useState, type FormEvent } from "react";
import { CHAT_ENDPOINT, openChat } from "@/lib/chat-constants";

const QUICK_AI_PROMPTS = [
  "Somos 4 personas con presupuesto de S/500, ¿qué cortes y entradas nos recomiendas?",
  "¿Qué diferencia hay entre Producción Exclusiva, Angus Reserva y Wagyu BMS 8-9?",
  "¿Cuál es el mejor término para un Ribeye madurado 21 días y con qué cerveza marida?",
  "Vamos con niños y alguien que no come carne roja, ¿qué platos recomiendas?",
];

export default function AiSommelierShowcase() {
  const [name, setName] = useState("");
  const [guests, setGuests] = useState("4");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("20:00");
  const [occasion, setOccasion] = useState("Cena de fin de semana");
  const [submitting, setSubmitting] = useState(false);
  const [confirmedUrl, setConfirmedUrl] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const handleQuickReserve = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSubmitting(true);
    setErr(null);
    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "save_lead",
          customer_name: name.trim(),
          guests_count: Number(guests) || 2,
          reservation_date: date,
          reservation_time: time,
          occasion,
        }),
      });
      const json = await res.json();
      if (json?.ok && json.whatsapp_url) {
        setConfirmedUrl(json.whatsapp_url);
        window.open(json.whatsapp_url, "_blank", "noopener,noreferrer");
      } else {
        setErr("No se pudo registrar la solicitud. Intenta de nuevo.");
      }
    } catch {
      setErr("Error de conexión. Puedes reservar directamente por WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="asistente-ia"
      className="relative overflow-hidden border-t border-[#efe3cf]/10 bg-[#140e0c] py-20 sm:py-28 text-[#efe3cf]"
      style={{
        backgroundImage:
          "radial-gradient(60% 60% at 15% 50%, rgba(107,26,44,0.34), transparent 70%), radial-gradient(50% 50% at 85% 25%, rgba(185,128,58,0.18), transparent 68%)",
      }}
    >
      <div className="wrap grid gap-10 lg:grid-cols-12 lg:items-center">
        {/* Left: AI Sommelier Pitch + Animated Demo Bubble */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#b9803a]/50 bg-[#b9803a]/15 px-3.5 py-1.5 font-mono text-[11px] font-bold text-[#e09a43]">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>EL PARRILLERO IA · CONECTADO A LA CARTA EN VIVO</span>
          </div>

          <h2 className="font-editorial text-3xl sm:text-5xl font-medium leading-[1.08]">
            Tu sommelier de carnes y anfitrión de reservas 24/7.
          </h2>

          <p className="max-w-xl text-sm sm:text-base leading-relaxed text-[#a89d92]">
            Entrenado con nuestra carta completa, precios reales en soles, escala Wagyu BMS 8-9 y
            maduración seca de 21 días. Arma combinaciones a tu presupuesto, resuelve dudas de
            términos o alérgenos y genera tu reserva lista para WhatsApp en segundos.
          </p>

          {/* Animated Live Preview Chat Mockup */}
          <div className="rounded-3xl border border-[#efe3cf]/15 bg-[#0c0b0b]/90 p-5 sm:p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-[#efe3cf]/10 pb-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#6b1a2c] text-sm">
                  🔥
                </span>
                <div>
                  <p className="text-xs font-bold text-[#efe3cf]">El Parrillero IA · 20sobre20</p>
                  <p className="font-mono text-[10px] text-emerald-400">
                    En línea · Respuesta instantánea
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => openChat()}
                className="rounded-full bg-[#efe3cf] px-3.5 py-1.5 text-[11px] font-bold text-[#16120f] hover:bg-white cursor-pointer"
              >
                Abrir Chat
              </button>
            </div>

            <div className="space-y-3 text-xs sm:text-sm">
              <div className="ml-auto max-w-[82%] rounded-2xl rounded-br-sm bg-[#6b1a2c] px-4 py-2.5 text-[#efe3cf]">
                Somos 3 amigos celebrando un cumpleaños en Punta Hermosa. ¿Nos conviene el Tomahawk
                o cortes individuales?
              </div>
              <div className="max-w-[90%] rounded-2xl rounded-bl-sm border border-[#efe3cf]/12 bg-[#1a1512] px-4 py-3 text-[#efe3cf]/92 leading-relaxed">
                Para 3 personas celebrando, el <strong className="text-[#e09a43]">Tomahawk Producción Exclusiva de 1 kg (S/420)</strong>{" "}
                madurado 21 días es el protagonista perfecto al centro de la mesa (incluye papas
                amarillas o ensalada). Súmale unos <strong>Chorizos Artesanales (S/38)</strong> y un{" "}
                <strong>Carpaccio de Ternera Angus (S/68)</strong> de entrada: rondan los{" "}
                <strong className="text-[#e09a43]">S/175 por persona</strong> antes de bebidas. ¿Te
                preparo la reserva por WhatsApp?
              </div>
            </div>

            {/* Clickable Prompt Chips */}
            <div className="pt-2">
              <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-[#958a80]">
                Haz clic para probar con la IA real:
              </p>
              <div className="flex flex-wrap gap-2">
                {QUICK_AI_PROMPTS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => openChat(q)}
                    className="rounded-full border border-[#efe3cf]/18 bg-[#181310] px-3 py-1.5 text-left text-[11px] text-[#efe3cf]/85 hover:border-[#b9803a] hover:text-[#e09a43] transition-colors cursor-pointer"
                  >
                    “{q}”
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Assisted Reservation Lead Form (Saves to Supabase + Opens WhatsApp) */}
        <div className="lg:col-span-5">
          <form
            onSubmit={handleQuickReserve}
            className="rounded-[2rem] border border-[#b9803a]/35 bg-[#191310]/95 p-6 sm:p-8 shadow-2xl space-y-4"
          >
            <div>
              <span className="font-caps text-[10px] font-bold uppercase tracking-[0.2em] text-[#e09a43]">
                Reserva Inteligente en 15 Segundos
              </span>
              <h3 className="mt-1 font-editorial text-2xl font-medium text-[#efe3cf]">
                Prepara tu mesa en Punta Hermosa
              </h3>
              <p className="mt-1 text-xs text-[#958a80]">
                Registra tus datos y abriremos WhatsApp con tu reserva lista para confirmar al
                instante.
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#efe3cf]/85 mb-1">
                Tu nombre *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ej. Andrea Mendoza"
                className="w-full rounded-xl border border-[#efe3cf]/20 bg-[#0c0b0b] px-3.5 py-2.5 text-sm text-[#efe3cf] placeholder:text-[#726860] focus:border-[#b9803a] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#efe3cf]/85 mb-1">
                  Personas
                </label>
                <select
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full rounded-xl border border-[#efe3cf]/20 bg-[#0c0b0b] px-3 py-2.5 text-sm text-[#efe3cf] focus:border-[#b9803a] focus:outline-none"
                >
                  {[1, 2, 3, 4, 5, 6, 8, 10, 12, 16].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? "persona" : "personas"}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#efe3cf]/85 mb-1">
                  Hora aprox.
                </label>
                <select
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full rounded-xl border border-[#efe3cf]/20 bg-[#0c0b0b] px-3 py-2.5 text-sm text-[#efe3cf] focus:border-[#b9803a] focus:outline-none"
                >
                  {["13:00", "14:00", "15:00", "19:00", "20:00", "21:00", "21:30"].map((t) => (
                    <option key={t} value={t}>
                      {t} hrs
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#efe3cf]/85 mb-1">Fecha</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-xl border border-[#efe3cf]/20 bg-[#0c0b0b] px-3 py-2.5 text-sm text-[#efe3cf] focus:border-[#b9803a] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#efe3cf]/85 mb-1">
                  Ocasión
                </label>
                <select
                  value={occasion}
                  onChange={(e) => setOccasion(e.target.value)}
                  className="w-full rounded-xl border border-[#efe3cf]/20 bg-[#0c0b0b] px-3 py-2.5 text-sm text-[#efe3cf] focus:border-[#b9803a] focus:outline-none"
                >
                  <option>Cena de fin de semana</option>
                  <option>Almuerzo familiar</option>
                  <option>Cumpleaños / Celebración</option>
                  <option>Reunión corporativa</option>
                  <option>Cita en pareja</option>
                </select>
              </div>
            </div>

            {err && <p className="text-xs text-red-400">{err}</p>}

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-xl bg-[#efe3cf] py-3.5 font-editorial text-sm font-bold text-[#16120f] hover:bg-white transition-colors disabled:opacity-60 cursor-pointer"
            >
              {submitting ? "Preparando reserva..." : "Confirmar mesa por WhatsApp →"}
            </button>

            {confirmedUrl && (
              <p className="text-center text-xs text-emerald-400">
                ✓ Solicitud registrada.{" "}
                <a
                  href={confirmedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline font-bold"
                >
                  Abrir WhatsApp nuevamente
                </a>
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
