export const RITE_LABELS: Record<string, string> = {
  PM: "Past Master",
  RAPM: "Rito Antiguo y Primitivo de Memphis",
  RAPMM: "Rito Antiguo y Primitivo de Memphis-Misraim",
  RN: "Régimen de Nápoles / Misraim",
  RER: "Régimen Escocés Rectificado",
  SN: "Escudero Novicio",
  MESA: "Maestro Escocés de San Andrés",
  CBCS: "Caballero Bienhechor de la Ciudad Santa",
  HRAJ: "Holy Royal Arch of Jerusalem",
  REAA: "Rito Escocés Antiguo y Aceptado",
  SC33: "Supremo Consejo del Grado 33",
  PRER: "Priorato del Régimen Escocés Rectificado",
  "SGC-HRAJ": "Supremo Gran Capítulo del HRAJ",
  SSAPMM: "Soberano Santuario de Memphis y Misraim",
};

export const riteLabel = (rite: string) => RITE_LABELS[rite] || rite;

export const listInSpanish = (items: string[]) => {
  if (items.length < 2) return items[0] || "";
  if (items.length === 2) return `${items[0]} y ${items[1]}`;
  return `${items.slice(0, -1).join(", ")} y ${items.at(-1)}`;
};

export const publicAuthorBio = (bio: string | undefined, rites: string[] = []) => {
  const base = bio || "Integrante del equipo editorial de Logia Abierta.";
  if (!rites.length) return base;
  const names = rites.map(riteLabel);
  return `${base} Su trabajo editorial dialoga con ${listInSpanish(names)}.`;
};
