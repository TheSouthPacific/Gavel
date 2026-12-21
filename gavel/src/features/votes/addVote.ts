import { doc, setDoc } from 'firebase/firestore';
import { firestore } from '@/firebase';
import type { VoteEntryProps } from '@/components/entries/votes/VoteEntry';

export async function addVote({ id, title, status, start, end, turnout, aye, nay, abstain, didnotvote, votetopic, debatetopic }: VoteEntryProps): Promise<VoteEntryProps[]> {
  await setDoc(doc(firestore, "votes", id), {
    id: id,
    title: title,
    status: status,
    start: start,
    end: end,
    turnout: turnout,
    aye: aye,
    nay: nay,
    abstain: abstain,
    didnotvote: didnotvote,
    votetopic: votetopic,
    debatetopic: debatetopic
  });
}