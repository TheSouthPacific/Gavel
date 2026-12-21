import { getDocs, Timestamp, collection, query, where } from 'firebase/firestore';
import { firestore } from '@/firebase';
import type { VoteEntryProps } from '@/components/entries/votes/VoteEntry';

interface editVoteProps{
  id: string
}

function parseFirestoreDate(value: unknown): Date {
  if (value instanceof Timestamp) return value.toDate();
  if (typeof value === 'string' || typeof value === 'number') return new Date(value);
  return new Date();
}

export async function getVote({ id }: editVoteProps): Promise<VoteEntryProps[]> {
  const votesRef = collection(firestore, 'votes');
  const q = query(votesRef, where('id', '==', id));
  const querySnapshot = await getDocs(q);

  return querySnapshot.docs
    .filter((doc) => doc.id !== 'template')
    .map((doc) => {
      const data = doc.data();

      return {
        id: (data.id || doc.id) as `A${string}`,
        title: data.title ?? '',
        type: data.type ?? '',
        status: data.status ?? '',
        motion: data.motion ?? '',
        second: data.second ?? '',
        start: parseFirestoreDate(data.start),
        end: parseFirestoreDate(data.end),
        turnout: data.turnout ?? 0,
        aye: data.aye ?? 0,
        nay: data.nay ?? 0,
        abstain: data.abstain ?? 0,
        didnotvote: data.didnotvote ?? 0,
        votetopic: data.votetopic ?? '',
        debatetopic: data.debatetopic ?? '',
        notes: data.notes ?? '',
      };
    });
}

// export async function editVote({ id }: editVoteProps): Promise<VoteEntryProps[]> {

// }
