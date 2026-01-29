"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { api } from "./lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

// Using Lucide React icons consistent with the dashboard
import { CheckCircle2, AlertCircle, ArrowRight, Code2 } from "lucide-react";

const languages = ["JavaScript", "Python", "Java", "C#", "Otro"] as const;

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export default function Page() {
  const [email, setEmail] = useState("");
  const [favoriteLanguage, setFavoriteLanguage] = useState<
    (typeof languages)[number] | ""
  >("");
  const [motivationText, setMotivationText] = useState("");

  const [touched, setTouched] = useState({
    email: false,
    favoriteLanguage: false,
  });

  const [loading, setLoading] = useState(false);
  const [serverMessage, setServerMessage] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const errors = useMemo(() => {
    const e: Record<string, string> = {};

    if (!email.trim()) e.email = "El correo electrónico es obligatorio";
    else if (!isValidEmail(email))
      e.email = "Por favor ingresa un correo válido";

    if (!favoriteLanguage)
      e.favoriteLanguage = "Debes seleccionar un lenguaje favorito";

    return e;
  }, [email, favoriteLanguage]);

  const canSubmit = Object.keys(errors).length === 0 && !loading;

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setServerMessage(null);
    setSuccess(false);

    if (!canSubmit) {
      setTouched({ email: true, favoriteLanguage: true });
      return;
    }

    setLoading(true);
    try {
      await api.createResponse({
        email: email.trim().toLowerCase(),
        motivation_text: motivationText.trim() ? motivationText.trim() : null,
        favorite_language: favoriteLanguage,
      });

      setSuccess(true);
      setServerMessage("¡Tu respuesta ha sido registrada exitosamente!");
      setMotivationText("");
      // Optional: Clear form
      setEmail("");
      setFavoriteLanguage("");
      setTouched({ email: false, favoriteLanguage: false });
    } catch (err: any) {
      if (err?.status === 409)
        setServerMessage(
          "Este correo electrónico ya ha registrado una respuesta.",
        );
      else if (err?.status === 400)
        setServerMessage(
          err?.message || "Los datos proporcionados no son válidos.",
        );
      else
        setServerMessage(
          "Ocurrió un error inesperado. Por favor intenta nuevamente.",
        );
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    return (
      <main className="min-h-screen p-6 flex items-center justify-center animate-fade-in">
        <Card className="glass-card w-full max-w-lg border-0">
          <CardHeader className="text-center pb-2">
            <div className="mx-auto mb-4 bg-green-100 p-4 rounded-full w-fit animate-slide-in">
              <CheckCircle2 className="text-green-600 w-8 h-8" />
            </div>
            <CardTitle className="text-2xl text-slate-800 font-bold">
              ¡Gracias por participar!
            </CardTitle>
            <CardDescription className="text-base mt-2 text-slate-600">
              {serverMessage}
            </CardDescription>
          </CardHeader>
          <CardFooter className="flex justify-center pt-8 pb-8">
            <Link href="/dashboard">
              <Button className="gap-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full px-8 h-12 text-base shadow-lg hover:shadow-xl transition-all">
                Ver resultados <ArrowRight size={18} />
              </Button>
            </Link>
          </CardFooter>
        </Card>
      </main>
    );
  }

  return (
    <main className="min-h-screen p-4 md:p-6 flex items-center justify-center">
      <div className="w-full max-w-lg animate-fade-in">
        <Card className="glass-card border-0 shadow-2xl">
          <CardHeader className="pb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-gradient-to-br from-indigo-500 to-violet-500 p-2.5 rounded-lg shadow-md">
                <Code2 className="text-white w-6 h-6" />
              </div>
              <span className="text-sm font-bold text-indigo-600 tracking-wider uppercase">
                Tech Survey 2026
              </span>
            </div>
            <CardTitle className="text-4xl font-extrabold text-slate-900 tracking-tight">
              Encuesta Dev
            </CardTitle>
            <CardDescription className="mt-3 text-lg text-slate-500">
              Queremos conocer más sobre tus preferencias tecnológicas.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-8" onSubmit={onSubmit}>
              <div className="space-y-3">
                <Label
                  htmlFor="email"
                  className="text-slate-700 text-sm font-semibold"
                >
                  Correo Electrónico <span className="text-red-500">*</span>
                </Label>
                <div className="relative">
                  <Input
                    id="email"
                    placeholder="tucorreo@ejemplo.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                    className={`
                      h-12 pl-4 rounded-xl border-slate-200 bg-white/50 backdrop-blur-sm
                      focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all
                      ${touched.email && errors.email ? "border-red-300 focus:ring-red-200 bg-red-50/10" : ""}
                    `}
                  />
                </div>
                {touched.email && errors.email && (
                  <p className="flex items-center gap-2 text-sm text-red-600 animate-slide-in">
                    <AlertCircle size={14} />
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="space-y-3">
                <Label
                  htmlFor="language"
                  className="text-slate-700 text-sm font-semibold"
                >
                  Lenguaje de Programación Favorito{" "}
                  <span className="text-red-500">*</span>
                </Label>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {languages.map((l, i) => (
                    <label
                      key={l}
                      className={`
                        relative cursor-pointer rounded-xl border p-4 text-sm font-medium text-center transition-all duration-200
                        ${
                          favoriteLanguage === l
                            ? "border-indigo-500 bg-indigo-50/80 text-indigo-700 shadow-sm ring-1 ring-indigo-500 scale-[1.02]"
                            : "border-slate-200 bg-white hover:border-indigo-200 hover:bg-slate-50 text-slate-600 hover:text-indigo-600"
                        }
                      `}
                      style={{ animationDelay: `${i * 50}ms` }}
                    >
                      <input
                        type="radio"
                        name="language"
                        value={l}
                        checked={favoriteLanguage === l}
                        onChange={(e) =>
                          setFavoriteLanguage(e.target.value as any)
                        }
                        className="sr-only"
                      />
                      {l}
                    </label>
                  ))}
                </div>
                {touched.favoriteLanguage && errors.favoriteLanguage && (
                  <p className="flex items-center gap-2 text-sm text-red-600 animate-slide-in">
                    <AlertCircle size={14} />
                    {errors.favoriteLanguage}
                  </p>
                )}
              </div>

              <div className="space-y-3">
                <Label
                  htmlFor="motivation"
                  className="text-slate-700 text-sm font-semibold"
                >
                  ¿Qué te motivó a aplicar?{" "}
                  <span className="text-slate-400 font-normal ml-1">
                    (Opcional)
                  </span>
                </Label>
                <Textarea
                  id="motivation"
                  rows={4}
                  value={motivationText}
                  onChange={(e) => setMotivationText(e.target.value)}
                  placeholder="Cuéntanos brevemente..."
                  className="resize-none rounded-xl border-slate-200 bg-white/50 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all p-4"
                />
              </div>

              {serverMessage && !success && (
                <div className="rounded-xl bg-red-50 border border-red-100 p-4 text-sm text-red-600 flex items-center gap-3 animate-fade-in">
                  <AlertCircle className="shrink-0" />
                  {serverMessage}
                </div>
              )}

              <Button
                type="submit"
                disabled={loading}
                className="w-full text-lg font-medium h-14 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg hover:shadow-indigo-500/30"
              >
                {loading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Enviando...
                  </div>
                ) : (
                  "Enviar Respuesta"
                )}
              </Button>
            </form>
          </CardContent>
          <CardFooter className="justify-center border-t border-slate-100 pt-6 pb-6 mt-2">
            <Link
              href="/dashboard"
              className="group text-sm font-medium text-slate-500 hover:text-indigo-600 transition-colors flex items-center gap-2"
            >
              Ver estadísticas del Dashboard
              <ArrowRight
                size={14}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </CardFooter>
        </Card>
      </div>
    </main>
  );
}
