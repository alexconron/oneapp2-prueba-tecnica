"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { api } from "../lib/api";
import {
  ArrowLeft,
  RefreshCw,
  BarChart3,
  Users,
  Clock,
  Mail,
} from "lucide-react";

type RecentRow = { email: string; created_at: string };
type StatRow = { option: string; count: number };

export default function DashboardPage() {
  const [total, setTotal] = useState<number>(0);
  const [recent, setRecent] = useState<RecentRow[]>([]);
  const [stats, setStats] = useState<StatRow[]>([]);
  const [selectedEmail, setSelectedEmail] = useState<string | null>(null);
  const [selectedText, setSelectedText] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const [detailsCache, setDetailsCache] = useState<Record<string, string>>({});

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [c, r, s] = await Promise.all([
        api.count(),
        api.recent(),
        api.stats(),
      ]);
      setTotal(c.total);
      setRecent(r);
      setStats(s);
    } catch {
      setError("No se pudo cargar el dashboard. Verifica tu conexión.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const openDetail = useCallback(
    async (email: string, date: string) => {
      setSelectedEmail(email);
      setSelectedDate(date);

      // Si ya lo tenemos en caché, usamos ese valor y no consultamos
      if (detailsCache[email]) {
        setSelectedText(detailsCache[email]);
        return;
      }

      setSelectedText("Cargando detalles...");
      try {
        const d = await api.byEmail(email);
        const text =
          d.motivation_text ||
          "El usuario no dejo ningún comentario sobre su motivación.";

        setDetailsCache((prev) => ({ ...prev, [email]: text }));
        setSelectedText(text);
      } catch {
        setSelectedText("No se pudo cargar el detalle.");
      }
    },
    [detailsCache],
  );

  return (
    <main className="min-h-screen p-6 md:p-12">
      <div className="mx-auto max-w-6xl space-y-8 animate-fade-in">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">
              Panel de Control
            </h1>
            <p className="text-slate-500 mt-1">
              Resumen de respuestas de la Encuesta Dev
            </p>
          </div>
          <div className="flex gap-3">
            <Link href="/">
              <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors shadow-sm">
                <ArrowLeft size={16} /> Ir al Formulario
              </button>
            </Link>
            <button
              onClick={load}
              disabled={loading}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors shadow-md disabled:opacity-70"
            >
              <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
              {loading ? "Actualizando..." : "Actualizar"}
            </button>
          </div>
        </div>

        {error && (
          <div className="p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl flex items-center gap-3">
            <span className="font-bold">Error:</span> {error}
          </div>
        )}

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <section className="glass-card p-6 rounded-2xl relative overflow-hidden group">
            <div className="absolute right-0 top-0 p-6 opacity-10 group-hover:scale-110 transition-transform duration-500">
              <Users size={64} className="text-indigo-600" />
            </div>
            <h2 className="text-sm font-medium text-slate-500 uppercase tracking-wider">
              Total Respuestas
            </h2>
            <p className="text-5xl font-bold text-slate-800 mt-2">{total}</p>
            <p className="text-sm text-green-600 mt-2 flex items-center gap-1">
              <span className="inline-block w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              Actualizado en tiempo real
            </p>
          </section>

          <section className="glass-card p-6 rounded-2xl md:col-span-2 flex flex-col justify-center">
            <h2 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-4 flex items-center gap-2">
              <BarChart3 size={18} /> Distribución por Lenguaje
            </h2>
            <div className="space-y-4">
              {stats.length === 0 && !loading ? (
                <div className="text-center text-slate-400 py-4">
                  No hay datos suficientes
                </div>
              ) : (
                stats.map((s, i) => {
                  const percentage =
                    total > 0 ? Math.round((s.count / total) * 100) : 0;
                  return (
                    <div key={s.option} className="group">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="font-medium text-slate-700">
                          {s.option}
                        </span>
                        <span className="text-slate-500">
                          {s.count} votos ({percentage}%)
                        </span>
                      </div>
                      <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full transition-all duration-1000 ease-out"
                          style={{
                            width: `${percentage}%`,
                            transitionDelay: `${i * 100}ms`,
                          }}
                        />
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </section>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Responses List */}
          <section className="glass-card rounded-2xl p-6 lg:col-span-2">
            <h2 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
              <Clock size={20} className="text-indigo-500" /> Actividad Reciente
            </h2>
            <div className="overflow-hidden">
              <ul className="space-y-3">
                {recent.map((r, i) => (
                  <li
                    key={r.email}
                    className={`
                      group flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 
                      rounded-xl border border-slate-100 hover:border-indigo-100 hover:bg-slate-50/80 
                      transition-all cursor-pointer animate-slide-in
                      ${selectedEmail === r.email ? "bg-indigo-50 border-indigo-200 ring-1 ring-indigo-200" : "bg-white"}
                    `}
                    onClick={() => openDetail(r.email, r.created_at)}
                    style={{ animationDelay: `${i * 100}ms` }}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`p-2 rounded-full ${selectedEmail === r.email ? "bg-indigo-200 text-indigo-700" : "bg-slate-100 text-slate-500 group-hover:bg-white group-hover:text-indigo-600"} transition-colors`}
                      >
                        <Mail size={18} />
                      </div>
                      <div>
                        <p className="font-medium text-slate-800">{r.email}</p>
                        <p className="text-xs text-slate-400">
                          ID de respuesta:{" "}
                          {Math.random().toString(36).toUpperCase()}
                        </p>
                      </div>
                    </div>
                    <div className="text-xs font-mono text-slate-500 bg-slate-100 px-3 py-1 rounded-full w-fit">
                      {new Date(r.created_at).toLocaleString()}
                    </div>
                  </li>
                ))}
                {recent.length === 0 && !loading && (
                  <li className="text-center py-10 text-slate-500 italic">
                    No hay respuestas registradas aún.
                  </li>
                )}
              </ul>
            </div>
          </section>

          {/* Details Sidebar */}
          <section className="glass-card rounded-2xl p-6 h-fit bg-gradient-to-b from-white to-slate-50">
            <h2 className="text-lg font-bold text-slate-800 mb-6 border-b pb-4">
              Detalle de Respuesta
            </h2>

            {selectedEmail ? (
              <div className="animate-fade-in space-y-4">
                <div>
                  <label className="text-xs font-bold text-indigo-500 uppercase tracking-wider">
                    Usuario
                  </label>
                  <p className="font-medium text-slate-900 break-all">
                    {selectedEmail}
                  </p>
                </div>

                <div>
                  <label className="text-xs font-bold text-indigo-500 uppercase tracking-wider">
                    Motivación
                  </label>
                  <div className="mt-2 text-sm text-slate-600 bg-white p-4 rounded-xl border border-slate-200 italic leading-relaxed shadow-sm">
                    "{selectedText}"
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-200">
                  {selectedDate && (
                    <p className="text-xs text-center text-slate-400 mt-1">
                      {new Date(selectedDate).toLocaleString()}
                    </p>
                  )}
                </div>
              </div>
            ) : (
              <div className="text-center py-12 px-4 text-slate-400">
                <div className="mx-auto w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                  <Mail size={24} className="text-slate-300" />
                </div>
                <p>
                  Selecciona una respuesta de la lista para ver los detalles
                  completos.
                </p>
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
