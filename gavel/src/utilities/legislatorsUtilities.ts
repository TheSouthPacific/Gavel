const VALID_CAUCUSES = ['The Cakeists', 'The Pieists', 'The Ice Creamists', 'Independent'] as const;
export type LegislatorCaucus = (typeof VALID_CAUCUSES)[number];

export function validateLegislatorID(legislatorID: FormDataEntryValue | null): string {
  if (typeof legislatorID !== 'string' || !legislatorID.trim()) {
    throw new Error('Legislator ID is required');
  }
  return legislatorID;
}

export function forumUsernameFromForm(formData: FormData, forumUsername: string): string {
  const raw = formData.get(forumUsername);

  if (typeof raw !== 'string') {
    throw new Error('Forum username must be a string');
  }

  return raw.trim();
}

export function discordUsernameFromForm(formData: FormData, discordUsername: string): string {
  const raw = formData.get(discordUsername);

  if (typeof raw !== 'string') {
    throw new Error('Discord username must be a string');
  }

  return raw.trim();
}

export function mainNationFromForm(formData: FormData, mainNation: string): string {
  const raw = formData.get(mainNation);

  if (typeof raw !== 'string') {
    throw new Error('Main nation must be a string');
  }

  return raw.trim();
}

export function regionNationFromForm(formData: FormData, regionNation: string): string {
  const raw = formData.get(regionNation);

  if (typeof raw !== 'string') {
    throw new Error('Region nation must be a string');
  }

  return raw.trim();
}

export function caucusFromForm(formData: FormData, name: string): LegislatorCaucus {
  const raw = formData.get(name);
  if (typeof raw === 'string' && (VALID_CAUCUSES as readonly string[]).includes(raw)) {
    return raw as LegislatorCaucus;
  }
  throw new Error('Legislator caucus must be The Cakeists, The Pieists, The Ice Creamists, or Independent');
}
