import { collection, where, query, limit, doc, getDocs, setDoc } from 'firebase/firestore';
import { firestore } from '@/firebase';
import { validateVoteID, validateTimestamp, numberFromForm, titleFromForm, statusFromForm, typeFromForm } from '@/utilities/votesUtilities'

export async function addVote(formData: FormData): Promise<void> {
  const voteID = validateVoteID(formData.get('voteID'));
  const votesRef = collection(firestore, 'votes');
  const q = query(votesRef, where('id', '==', voteID), limit(1));
  const querySnapshot = await getDocs(q);

  if (!querySnapshot.empty) {
    throw new Error('Vote entry with this Vote ID already exists');
  }

  const voteRef = doc(firestore, 'votes', voteID);
  await setDoc(voteRef, {
    id: voteID,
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
    debatetopicid: numberFromForm(formData, 'voteDebateTopic','Debate topic'),
  });
}