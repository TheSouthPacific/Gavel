import { doc, setDoc } from 'firebase/firestore';
import { firestore } from '@/firebase';

export async function addVote(formData: FormData): Promise<void> {
  const id = formData.get('id');
  if (typeof id !== 'string') {
    throw new Error('Vote ID is required');
  }

  const numberFromForm = (name: string): number => {
    const value = formData.get(name);
    return typeof value === 'string' && value !== '' ? Number(value) : 0;
  };

  await setDoc(doc(firestore, "votes", id), {
    id: id,
    title: formData.get('title'),
    status: formData.get('status'),
    start: formData.get('start'),
    end: formData.get('end'),
    turnout: numberFromForm('turnout'),
    aye: numberFromForm('aye'),
    nay: numberFromForm('nay'),
    abstain: numberFromForm('abstain'),
    didnotvote: numberFromForm('didnotvote'),
    votetopic: formData.get('votetopic'),
    debatetopic: formData.get('debatetopic')
  });
}