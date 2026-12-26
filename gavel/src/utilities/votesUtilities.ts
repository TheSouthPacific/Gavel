import { Timestamp } from 'firebase/firestore';

export function validateVoteID(voteID: FormDataEntryValue | null): string {
  if (typeof voteID !== 'string' || !voteID.trim()) {
    throw new Error('Vote ID is required');
  }
  return voteID;
}

export function validateTimestamp(value: FormDataEntryValue | null, name: string): Timestamp {
  if (typeof value !== 'string' || !value.trim()) {
    throw new Error(`${name} is required`);
  }

  const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2})(?:\.(\d{1,3}))?)?$/.exec(value);
  if (!match) {
    throw new Error(`${name} is not a valid date`);
  }

  const [, year, month, day, hour, minute, second = '0', fraction = '0'] = match;
  const millisecond = Number(fraction.padEnd(3, '0'));
  const date = new Date(Date.UTC(
    Number(year),
    Number(month) - 1,
    Number(day),
    Number(hour),
    Number(minute),
    Number(second),
    millisecond,
  ));

  if (
    Number.isNaN(date.getTime())
    || date.getUTCFullYear() !== Number(year)
    || date.getUTCMonth() !== Number(month) - 1
    || date.getUTCDate() !== Number(day)
    || date.getUTCHours() !== Number(hour)
    || date.getUTCMinutes() !== Number(minute)
    || date.getUTCSeconds() !== Number(second)
  ) {
    throw new Error(`${name} is not a valid date`);
  }

  return Timestamp.fromDate(date);
}

export function formatUtcDatetimeLocal(value: Date): string {
  return value.toISOString().slice(0, 16);
}

export function numberFromForm(formData: FormData, fieldName: string, name: string): number {
  const raw = formData.get(fieldName);

  if (raw === null || (typeof raw === 'string' && raw.trim() === '')) {
    return 0;
  }

  if (typeof raw !== 'string') {
    throw new Error(`${name} must be a number`);
  }

  const parsed = Number(raw.trim());
  if (!Number.isFinite(parsed)) {
    throw new Error(`${name} must be a valid number`);
  }

  if (parsed < 0) {
    throw new Error(`${name} cannot be negative`);
  }

  return parsed;
}

const VALID_STATUSES = ['Passed', 'At Vote', 'Failed'] as const;
const VALID_TYPES = ['Standard', 'Constitutional', 'Appointment', 'Nomination'] as const;
export type VoteStatus = (typeof VALID_STATUSES)[number];
export type VoteType = (typeof VALID_TYPES)[number];

export function titleFromForm(formData: FormData, name: string): string {
  const raw = formData.get(name);

  if (typeof raw !== 'string') {
    throw new Error('Vote title must be a string');
  }

  return raw.trim();
}

export function statusFromForm(formData: FormData, name: string): VoteStatus {
  const raw = formData.get(name);
  if (typeof raw === 'string' && (VALID_STATUSES as readonly string[]).includes(raw)) {
    return raw as VoteStatus;
  }
  throw new Error('Vote status must be Passed, At Vote, or Failed');
}

export function typeFromForm(formData: FormData, name: string): VoteType {
  const raw = formData.get(name);
  if (typeof raw === 'string' && (VALID_TYPES as readonly string[]).includes(raw)) {
    return raw as VoteType;
  }
  throw new Error('Vote type must be Standard, Constitutional, Appointment or Nomination');
}

export function parseFirestoreDate(value: unknown): Date {
  if (value instanceof Timestamp) return value.toDate();
  if (typeof value === 'string' || typeof value === 'number') return new Date(value);
  return new Date();
}