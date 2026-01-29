import { Request, Response } from "express";
import {
  insertResponse,
  getResponsesCount,
  getRecentResponses,
  getLanguageStats,
  getResponseByEmail,
} from "../repositories/response.repository.js";

const allowedLanguagues = new Set([
  "JavaScript",
  "Python",
  "Java",
  "C#",
  "Otro",
]);

function isValidEmail(email: unknown): email is string {
  if (typeof email !== "string") return false;

  const trimmedEmail = email.trim();

  if (trimmedEmail.length === 0) return false;

  // Simple email validation regex
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
}

export function createResponseController(req: Request, res: Response) {
  const { email, motivation_text, favorite_language } = req.body ?? {};

  if (!isValidEmail(email))
    return res.status(400).json({ message: "Email invalido" });

  if (!allowedLanguagues.has(favorite_language))
    return res.status(400).json({ message: "Lenguaje invalido" });

  try {
    insertResponse({
      email: email.trim().toLocaleLowerCase(),
      motivation_text:
        typeof motivation_text === "string" ? motivation_text : null,
      favorite_language,
    });

    return res.status(201).json({ message: "Respuesta guardada" });
  } catch (error: any) {
    if (error.code === "SQLITE_CONSTRAINT_UNIQUE")
      return res.status(409).json({ message: "Email ya registrado" });

    return res.status(500).json({ message: "Error interno" });
  }
}

export function countResponsesController(_req: Request, res: Response) {
  const { total } = getResponsesCount();
  return res.json({ total });
}

export function recentResponsesController(_req: Request, res: Response) {
  const rows = getRecentResponses();
  return res.json(rows);
}
export function statsController(_req: Request, res: Response) {
  const rows = getLanguageStats();
  return res.json(rows);
}
export function getResponseByEmailController(req: Request, res: Response) {
  const email = String(req.params.email || "")
    .trim()
    .toLocaleLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ message: "Email invalido" });
  }

  const row = getResponseByEmail(email);

  if (!row)
    return res
      .status(404)
      .json({ message: "No existe respuesta para ese email" });

  return res.json({ email, motivation_text: row.motivation_text });
}
