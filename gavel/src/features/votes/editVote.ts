import { doc, updateDoc, getDoc } from 'firebase/firestore';
import { firestore } from '@/firebase';
import { parseFirestoreDate, validateTimestamp, numberFromForm, titleFromForm, statusFromForm, typeFromForm } from '@/utilities/votesUtilities'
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
      absent: data.absent ?? 0,
      thecakeiststurnout: data.thecakeiststurnout ?? 0,
      thepieiststurnout: data.thepieiststurnout ?? 0,
      theicecreamiststurnout: data.theicecreamiststurnout ?? 0,
      independentturnout: data.independentturnout ?? 0,
      votetopicid: data.votetopicid ?? 0,
      debatetopicid: data.debatetopicid ?? 0,
    },];
}

export async function editVote(formData: FormData, { id }: editVoteProps): Promise<void> {
  const voteRef = doc(firestore, 'votes', id);

  await updateDoc(voteRef, {
    id: id,
    title: titleFromForm(formData, 'voteTitle'),
    status: statusFromForm(formData, 'voteStatus'),
    type: typeFromForm(formData, 'voteType'),
    start: validateTimestamp(formData.get('voteStart'), 'Start date'),
    end: validateTimestamp(formData.get('voteEnd'), 'End date'),
    turnout: numberFromForm(formData, 'voteTurnout', 'Turnout'),
    aye: numberFromForm(formData, 'voteAye', 'Aye'),
    nay: numberFromForm(formData, 'voteNay', 'Nay'),
    abstain: numberFromForm(formData, 'voteAbstain', 'Abstain'),
    absent: numberFromForm(formData, 'voteAbsent', 'Absent'),
    thecakeiststurnout: numberFromForm(formData, 'voteTheCakeistsTurnout', 'The Cakeists Turnout'),
    thepieiststurnout: numberFromForm(formData, 'voteThePieistsTurnout', 'The Pieists Turnout'),
    theicecreamiststurnout: numberFromForm(formData, 'voteTheIceCreamistsTurnout', 'The Ice Creamists Turnout'),
    independentturnout: numberFromForm(formData, 'voteIndependentTurnout', 'Independent Turnout'),
    votetopicid: numberFromForm(formData, 'voteVoteTopic', 'Vote topic'),
    debatetopicid: numberFromForm(formData, 'voteDebateTopic', 'Debate topic'),
  });
}
