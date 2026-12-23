import { doc, deleteDoc } from "firebase/firestore";
import { firestore } from '@/firebase';

interface deleteVoteProps {
  entryID: string;
}

export async function deleteVote({ entryID }: deleteVoteProps): Promise<void> {
  await deleteDoc(doc(firestore, 'votes', entryID));
}