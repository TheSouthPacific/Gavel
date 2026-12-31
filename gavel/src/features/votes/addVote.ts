import { collection, where, query, limit, doc, getDocs, setDoc } from 'firebase/firestore';
import { firestore } from '@/firebase';
import { validateVoteID, validateTimestamp, numberFromForm, titleFromForm, statusFromForm, typeFromForm } from '@/utilities/votesUtilities'
import type { SelectOptionProps } from '@/components/fields/Select';

export async function addVote(formData: FormData): Promise<void> {
  const voteID = validateVoteID(formData.get('addVoteID'));
  const votesRef = collection(firestore, 'votes');
  const q = query(votesRef, where('id', '==', voteID), limit(1));
  const querySnapshot = await getDocs(q);

  if (!querySnapshot.empty) {
    throw new Error('Vote entry with this Vote ID already exists');
  }

  const voteRef = doc(firestore, 'votes', voteID);
  await setDoc(voteRef, {
    id: voteID,
    title: titleFromForm(formData, 'addVoteTitle'),
    status: statusFromForm(formData, 'addVoteStatus'),
    type: typeFromForm(formData, 'addVoteType'),
    start: validateTimestamp(formData.get('addVoteStart'), 'Start'),
    end: validateTimestamp(formData.get('addVoteEnd'), 'End'),
    turnout: numberFromForm(formData, 'addVoteTurnout', 'Turnout'),
    aye: numberFromForm(formData, 'addVoteAye', 'Aye'),
    nay: numberFromForm(formData, 'addVoteNay', 'Nay'),
    abstain: numberFromForm(formData, 'addVoteAbstain', 'Abstain'),
    absent: numberFromForm(formData, 'addVoteAbsent', 'Absent'),
    thecakeiststurnout: numberFromForm(formData, 'addVoteTheCakeistsTurnout', 'The Cakeists Turnout'),
    thepieiststurnout: numberFromForm(formData, 'addVoteThePieistsTurnout', 'The Pieists Turnout'),
    theicecreamiststurnout: numberFromForm(formData, 'addVoteTheIceCreamistsTurnout', 'The Ice Creamists Turnout'),
    independentturnout: numberFromForm(formData, 'addVoteIndependentTurnout', 'Independent Turnout'),
    votetopicid: numberFromForm(formData, 'addVoteVoteTopic', 'Vote topic'),
    discussiontopicid: numberFromForm(formData, 'addVoteDiscussionTopic','Discussion topic'),
  });
}

export async function getAddLegislatorsList(): Promise<SelectOptionProps[]> {
  const querySnapshot = await getDocs(collection(firestore, 'legislators'));

  return querySnapshot.docs
    .filter((doc) => doc.id !== 'template')
    .map((doc): string => String(doc.data().forumusername ?? '').trim())
    .filter(Boolean)
    .sort((a, b) => a.localeCompare(b, undefined, { sensitivity: 'base' }))
    .map((forumname): SelectOptionProps => ({
      label: forumname,
      value: forumname,
    }));
}
