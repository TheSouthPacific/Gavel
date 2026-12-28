import { doc, deleteDoc } from "firebase/firestore";
import { firestore } from '@/firebase';

interface deleteLegislatorProps {
  id: string;
}

export async function deleteLegislator({ id }: deleteLegislatorProps): Promise<void> {
  await deleteDoc(doc(firestore, 'legislators', id));
}
