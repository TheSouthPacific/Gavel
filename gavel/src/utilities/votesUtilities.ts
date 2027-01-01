import { getDocs, collection, Timestamp } from 'firebase/firestore';
import { firestore } from '@/firebase';
import { systemOptionsLocale, systemOptionsTimezone } from './systemOptions';

const VALID_STATUSES = ['Passed', 'At Vote', 'Failed'] as const;
const VALID_TYPES = ['Standard', 'Constitutional', 'Appointment', 'Nomination'] as const;
export type VoteStatus = (typeof VALID_STATUSES)[number];
export type VoteType = (typeof VALID_TYPES)[number];
export type VoteChoice = 'Aye' | 'Nay' | 'Abstain' | 'Absent';

export interface VoteRecordsTotals {
  turnout: number;
  aye: number;
  nay: number;
  abstain: number;
  absent: number;
}

export interface VoteCaucusesTotals {
  thecakeists: number;
  thepieists: number;
  theicecreamists: number;
  independent: number;
}

export function voteRecordsFromForm(formData: FormData, legislatorIDs: readonly string[]): Record<string, VoteChoice> {
  const records: Record<string, VoteChoice> = {};

  for (const legislatorID of legislatorIDs) {
    const raw = formData.get(`voteRecord.${legislatorID}`);
    if (
      raw !== 'Aye'
      && raw !== 'Nay'
      && raw !== 'Abstain'
      && raw !== 'Absent'
    ) {
      throw new Error(`A vote record is required for legislator "${legislatorID}"`);
    }

    records[legislatorID] = raw;
  }

  return records;
}

export function voteRecordsTotals(records: Record<string, VoteChoice>): VoteRecordsTotals {
  const counts = Object.values(records).reduce(
    (totals, choice) => {
      if (choice === 'Aye') totals.aye += 1;
      if (choice === 'Nay') totals.nay += 1;
      if (choice === 'Abstain') totals.abstain += 1;
      if (choice === 'Absent') totals.absent += 1;
      return totals;
    },
    { turnout: 0, aye: 0, nay: 0, abstain: 0, absent: 0 },
  );

  counts.turnout = counts.aye + counts.nay + counts.abstain;
  return counts;
}

export async function voteCaucusesValues(records: Record<string, VoteChoice>): Promise<VoteCaucusesTotals> {
  const querySnapshot = await getDocs(collection(firestore, 'legislators'));
  const counts: VoteCaucusesTotals = { thecakeists: 0, thepieists: 0, theicecreamists: 0, independent: 0 };

  for (const legislatorDoc of querySnapshot.docs) {
    if (legislatorDoc.id === 'template') continue;

    const data = legislatorDoc.data();
    const legislatorID = String(data.legislatorid ?? legislatorDoc.id);
    const choice = records[legislatorID];

    if (!choice || choice === 'Absent') continue;

    if (data.caucus === 'The Cakeists') counts.thecakeists += 1;
    if (data.caucus === 'The Pieists') counts.thepieists += 1;
    if (data.caucus === 'The Ice Creamists') counts.theicecreamists += 1;
    if (data.caucus === 'Independent') counts.independent += 1;
  }

  return counts;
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

export function titleFromForm(formData: FormData, name: string): string {
  const raw = formData.get(name);

  if (typeof raw !== 'string') {
    throw new Error('Vote title must be a string');
  }

  return raw.trim();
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

  const trimmed = value.trim();
  const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?$/.exec(trimmed);
  if (!match) {
    throw new Error(`${name} is not a valid date`);
  }

  const [, y, m, d, hh, mm, ss = '0'] = match;
  const year = Number(y);
  const month = Number(m);
  const day = Number(d);
  const hour = Number(hh);
  const minute = Number(mm);
  const second = Number(ss);

  const wallAsUtc = Date.UTC(year, month - 1, day, hour, minute, second);
  const check = new Date(wallAsUtc);
  if (
    check.getUTCFullYear() !== year ||
    check.getUTCMonth() !== month - 1 ||
    check.getUTCDate() !== day ||
    hour > 23 ||
    minute > 59 ||
    second > 59
  ) {
    throw new Error(`${name} is not a valid date`);
  }

  const timeZone = systemOptionsTimezone();
  const initialOffset = getTimeZoneOffsetMs(new Date(wallAsUtc), timeZone);
  let resolved = new Date(wallAsUtc - initialOffset);

  const refinedOffset = getTimeZoneOffsetMs(resolved, timeZone);
  if (refinedOffset !== initialOffset) {
    resolved = new Date(wallAsUtc - refinedOffset);
  }

  return Timestamp.fromDate(resolved);
}

export function formatTimestampLocal(date: Date): string {
  return new Intl.DateTimeFormat(systemOptionsLocale(), {
    hour: 'numeric',
    minute: 'numeric',
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZoneName: 'short',
    timeZone: systemOptionsTimezone(),
  }).format(date);
}

export function formatTimestampLocalValue(date: Date): string {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: systemOptionsTimezone(),
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date);

  const map = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return `${map.year}-${map.month}-${map.day}T${map.hour}:${map.minute}`;
}

export function convertTimestampToDate(timestamp: Timestamp): Date {
  return timestamp.toDate();
}

function getTimeZoneOffsetMs(date: Date, timeZone: string): number {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date);

  const map = Object.fromEntries(parts.map(({ type, value }) => [type, Number(value)]));
  const zonedAsUtc = Date.UTC(
    map.year,
    map.month - 1,
    map.day,
    map.hour,
    map.minute,
    map.second,
  );

  return zonedAsUtc - date.getTime();
}
