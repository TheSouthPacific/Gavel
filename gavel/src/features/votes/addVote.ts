import { collection, where, query, limit, doc, getDocs, setDoc } from 'firebase/firestore';
import { firestore } from '@/firebase';
import { validateVoteID, validateTimestamp, numberFromForm, titleFromForm, statusFromForm } from '@/utilities/votesUtilities'

export async function addVote(formData: FormData): Promise<void> {
  const votesRef = collection(firestore, 'votes');
  const q = query(votesRef, where('id', '==', validateVoteID(formData.get('voteID'))), limit(1));
  const querySnapshot = await getDocs(q);

  if (!querySnapshot.empty) {
    throw new Error('Vote entry with this Vote ID already exists');
  }

  const voteRef = doc(firestore, 'votes', validateVoteID(formData.get('voteID')));
  await setDoc(voteRef, {
    id: validateVoteID(formData.get('voteID')),
    title: titleFromForm(formData, 'voteTitle'),
    status: statusFromForm(formData, 'voteStatus'),
    start: validateTimestamp(formData.get('voteStart'), 'Start date'),
    end: validateTimestamp(formData.get('voteEnd'), 'End date'),
    turnout: numberFromForm(formData, 'voteTurnout', 'Turnout'),
    aye: numberFromForm(formData, 'voteAye', 'Aye'),
    nay: numberFromForm(formData, 'voteNay', 'Nay'),
    abstain: numberFromForm(formData, 'voteAbstain', 'Abstain'),
    didnotvote: numberFromForm(formData, 'voteDidNotVote', 'No Vote'),
    votetopicid: numberFromForm(formData, 'voteVoteTopic', 'Vote topic'),
    debatetopicid: numberFromForm(formData, 'voteDebateTopic','Debate topic'),
  });
}