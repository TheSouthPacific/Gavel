import { doc, getDoc } from 'firebase/firestore';
import { firestore } from '@/firebase';
import { convertTimestampToDate } from '@/utilities/discussionsUtilities'
import type { DiscussionEntryProps } from '@/components/entries/discussions/DiscussionEntry';

interface informationDiscussionProps {
  id: string
}

export async function getDiscussion({ id }: informationDiscussionProps): Promise<DiscussionEntryProps[]> {
  const discussionRef = doc(firestore, 'discussions', id);
  const discussionsSnap = await getDoc(discussionRef);

  if (!discussionsSnap.exists()) return [];

  const data = discussionsSnap.data();

  return [{
      id: data.id ?? discussionsSnap.id,
      title: data.title ?? '',
      status: (data.status as 'Active' | 'Inactive') ?? 'Active',
      start: convertTimestampToDate(data.start),
      end: convertTimestampToDate(data.end),
      discussiontopicid: data.discussiontopicid ?? 0,
    },];
}
