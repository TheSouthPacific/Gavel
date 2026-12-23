import { doc, deleteDoc } from "firebase/firestore";
import { firestore } from '@/firebase';

interface deleteVoteProps {
  id: string;
}

export async function deleteVote({ id }: deleteVoteProps): Promise<void> {
  await deleteDoc(doc(firestore, 'votes', id));
}
