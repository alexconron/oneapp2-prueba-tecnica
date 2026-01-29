import db from "../db/sqlite";

export interface CreateResponseInput {
  email: string;
  motivation_text: string | null;
  favorite_language: string;
}

export function insertResponse(input: CreateResponseInput) {
  const statement = db.prepare(`
        INSERT INTO responses (email, motivation_text, favorite_language)
        VALUES (?, ? ,?)
        `);

  return statement.run(
    input.email,
    input.motivation_text,
    input.favorite_language,
  );
}

export function getResponsesCount(): { total: number } {
  return db
    .prepare(
      `
            SELECT COUNT(*) as total FROM responses
        `,
    )
    .get() as { total: number };
}

export function getRecentResponses(): { email: string; created_at: string }[] {
  return db
    .prepare(
      `
      SELECT email, created_at
      FROM responses
      ORDER BY created_at DESC
      LIMIT 5
    `,
    )
    .all() as { email: string; created_at: string }[];
}

export function getLanguageStats(): { option: string; count: number }[] {
  return db
    .prepare(
      `
      SELECT favorite_language AS option, COUNT(*) AS count
      FROM responses
      GROUP BY favorite_language
      ORDER BY count DESC
    `,
    )
    .all() as { option: string; count: number }[];
}

export function getResponseByEmail(
  email: string,
): { motivation_text: string | null } | undefined {
  return db
    .prepare(
      `
      SELECT motivation_text
      FROM responses
      WHERE email = ?
      LIMIT 1
    `,
    )
    .get(email) as { motivation_text: string | null } | undefined;
}
