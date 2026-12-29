import { collection, getDocs } from 'firebase/firestore';
import { firestore } from '@/firebase';
import { convertTimestampToDate } from '@/utilities/discussionsUtilities'
import type { DiscussionEntryProps } from '@/components/entries/discussions/DiscussionEntry';

export async function getDiscussions(): Promise<DiscussionEntryProps[]> {
  const querySnapshot = await getDocs(collection(firestore, 'discussions'));

  return querySnapshot.docs
    .filter((doc) => doc.id !== 'template')
    .map((doc) => {
      const data = doc.data();

      return {
        id: data.id ?? doc.id,
        title: data.title ?? '',
        status: (data.status as 'Active' | 'Inactive') ?? 'Active',
        start: convertTimestampToDate(data.start),
        end: convertTimestampToDate(data.end),
        discussiontopicid: data.discussiontopicid ?? 0,
      };
    });
}
