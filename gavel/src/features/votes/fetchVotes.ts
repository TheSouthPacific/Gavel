import { collection, getDocs, Timestamp } from 'firebase/firestore';
import { firestore } from '@/firebase';
import type { VoteEntryProps } from '@/components/entries/votes/VoteEntry';

function parseFirestoreDate(value: unknown): Date {
  if (value instanceof Timestamp) return value.toDate();
  if (typeof value === 'string' || typeof value === 'number') return new Date(value);
  return new Date();
}

export async function getVotes(): Promise<VoteEntryProps[]> {
  const querySnapshot = await getDocs(collection(firestore, 'votes'));

  return querySnapshot.docs
    .filter((doc) => doc.id !== 'template')
    .map((doc) => {
      const data = doc.data();

      return {
        id: (data.id || doc.id) as `A${string}`,
        title: data.title ?? '',
        type: data.type ?? '',
        status: data.status as "Passed" | "At Vote" | "Failed" ?? '',
        motion: data.motion ?? '',
        second: data.second ?? '',
        start: parseFirestoreDate(data.start),
        end: parseFirestoreDate(data.end),
        turnout: data.turnout ?? 0,
        aye: data.aye ?? 0,
        nay: data.nay ?? 0,
        abstain: data.abstain ?? 0,
        didnotvote: data.didnotvote ?? 0,
        votetopic: data.votetopic as `https://thesouthpacific.org/t/${number}` ?? "https://thesouthpacific.org/c/assembly/8/none",
        debatetopic: data.debatetopic as `https://thesouthpacific.org/t/${number}` ?? "https://thesouthpacific.org/c/assembly/8/none",
        notes: data.notes ?? '',
      };
    });
}
