import templateData from "@/data/templates.json";
import { Occasion, Relation, Tone } from "@/types/card";

type TemplateStore = Record<string, Record<string, string[]>>;

const templates = templateData as unknown as TemplateStore;

export function interpolateTemplate(
  template: string,
  params: {
    name?: string;
    age_or_years?: number | null;
    relation?: Relation;
    occasion?: Occasion;
  }
): string {
  const name = params.name?.trim() || "friend";
  const age = params.age_or_years ? String(params.age_or_years) : params.occasion === "birthday" ? "21" : "5";
  const relation = params.relation || "friend";

  return template
    .replace(/{name}/g, name)
    .replace(/{age}/g, age)
    .replace(/{relation}/g, relation);
}

export function getWishSuggestions(params: {
  occasion: Occasion;
  tone: Tone;
  name?: string;
  age_or_years?: number | null;
  relation?: Relation;
  count?: number;
}): string[] {
  const { occasion, tone, name, age_or_years, relation, count = 5 } = params;

  const pool = templates[occasion]?.[tone] || [];
  if (!pool.length) {
    return [
      `Happy ${occasion === "birthday" ? "Birthday" : "Anniversary"} ${name || "friend"}! Wishing you all the love and purrs!`,
    ];
  }

  // Shuffle or select 5 unique items
  const shuffled = [...pool].sort(() => 0.5 - Math.sin(pool.length));
  const selected = shuffled.slice(0, count);

  return selected.map((tpl) =>
    interpolateTemplate(tpl, {
      name,
      age_or_years,
      relation,
      occasion,
    })
  );
}
