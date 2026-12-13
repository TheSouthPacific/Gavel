import { collection, getDocs, Timestamp } from 'firebase/firestore';
import { firestore } from '@/firebase';
import type { VoteEntryProps } from '@/components/entries/VoteEntry';

export async function getVotes(): Promise<VoteEntryProps[]> {
  const querySnapshot = await getDocs(collection(firestore, "votes"));

  return querySnapshot.docs.map((doc) => {
    const data = doc.data();

    return {
      id: doc.id as `A${string}`,
      title: data.title,
      status: data.status,
      start: data.start instanceof Timestamp ? data.start.toDate() : new Date(data.start),
      end: data.end instanceof Timestamp ? data.end.toDate() : new Date(data.end),
      turnout: data.turnout,
      aye: data.aye,
      nay: data.nay,
      abstain: data.abstain,
      didnotvote: data.didnotvote,
      votetopic: data.votetopic,
      debatetopic: data.debatetopic,
    };
  });
}
