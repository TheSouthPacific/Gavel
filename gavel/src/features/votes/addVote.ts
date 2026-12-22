import { collection, where, query, limit, doc, getDocs, setDoc } from 'firebase/firestore';
import { firestore } from '@/firebase';

export async function addVote(formData: FormData): Promise<void> {
  const id = formData.get('voteID');
  if (typeof id !== 'string') {
    throw new Error('Vote ID is required');
  }

  const numberFromForm = (name: string): number => {
    const value = formData.get(name);
    return typeof value === 'string' && value !== '' ? Number(value) : 0;
  };

  const votesRef = collection(firestore, 'votes');
  const q = query(votesRef, where('id', '==', id), limit(1));
  const querySnapshot = await getDocs(q);

  if (!querySnapshot.empty) {
    throw new Error('Vote entry with this Vote ID already exists');
  }

  await setDoc(doc(firestore, "votes", id), {
    id: id,
    title: formData.get('voteTitle'),
    status: formData.get('voteStatus'),
    start: formData.get('voteStart'),
    end: formData.get('voteEnd'),
    turnout: numberFromForm('voteTurnout'),
    aye: numberFromForm('voteAye'),
    nay: numberFromForm('voteNay'),
    abstain: numberFromForm('voteAbstain'),
    didnotvote: numberFromForm('voteNoVote'),
    votetopic: formData.get('voteVoteTopic'),
    debatetopic: formData.get('voteDebateTopic')
  });
}