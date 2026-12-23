import { doc, updateDoc, getDoc } from 'firebase/firestore';
import { firestore } from '@/firebase';
import { parseFirestoreDate, validateVoteID, validateTimestamp, numberFromForm, titleFromForm, statusFromForm, typeFromForm } from '@/utilities/votesUtilities'
import type { VoteEntryProps } from '@/components/entries/votes/VoteEntry';

interface editVoteProps {
  id: string
}

export async function getVote({ id }: editVoteProps): Promise<VoteEntryProps[]> {
  const voteRef = doc(firestore, 'votes', id);
  const votesSnap = await getDoc(voteRef);

  if (!votesSnap.exists()) return [];

  const data = votesSnap.data();

  return [{
      id: data.id ?? votesSnap.id,
      title: data.title ?? '',
      status: (data.status as 'Passed' | 'At Vote' | 'Failed') ?? 'At Vote',
      type: (data.type as 'Standard' | 'Constitutional' | 'Appointment' | 'Nomination') ?? 'Standard',
      start: parseFirestoreDate(data.start),
      end: parseFirestoreDate(data.end),
      turnout: data.turnout ?? 0,
      aye: data.aye ?? 0,
      nay: data.nay ?? 0,
      abstain: data.abstain ?? 0,
      didnotvote: data.didnotvote ?? 0,
      votetopicid: data.votetopicid ?? 0,
      debatetopicid: data.debatetopicid ?? 0,
    },];
}

export async function editVote(formData: FormData): Promise<void> {
  const voteID = validateVoteID(formData.get('voteID'));
  const voteRef = doc(firestore, 'votes', voteID);

  await updateDoc(voteRef, {
    // id: voteID,
    title: titleFromForm(formData, 'voteTitle'),
    status: statusFromForm(formData, 'voteStatus'),
    type: typeFromForm(formData, 'voteType'),
    start: validateTimestamp(formData.get('voteStart'), 'Start date'),
    end: validateTimestamp(formData.get('voteEnd'), 'End date'),
    turnout: numberFromForm(formData, 'voteTurnout', 'Turnout'),
    aye: numberFromForm(formData, 'voteAye', 'Aye'),
    nay: numberFromForm(formData, 'voteNay', 'Nay'),
    abstain: numberFromForm(formData, 'voteAbstain', 'Abstain'),
    didnotvote: numberFromForm(formData, 'voteDidNotVote', 'No Vote'),
    votetopicid: numberFromForm(formData, 'voteVoteTopic', 'Vote topic'),
    debatetopicid: numberFromForm(formData, 'voteDebateTopic', 'Debate topic'),
  });
}
