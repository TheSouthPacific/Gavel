import { doc, deleteDoc } from "firebase/firestore";
import { firestore } from '@/firebase';

interface deleteDiscussionProps {
  id: string;
}

export async function deleteDiscussion({ id }: deleteDiscussionProps): Promise<void> {
  await deleteDoc(doc(firestore, 'discussions', id));
}
