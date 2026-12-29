import { doc, updateDoc, getDoc } from 'firebase/firestore';
import { firestore } from '@/firebase';
import { convertTimestampToDate, validateTimestamp, numberFromForm, titleFromForm, statusFromForm } from '@/utilities/discussionsUtilities'
import type { DiscussionEntryProps } from '@/components/entries/discussions/DiscussionEntry';

interface editDiscussionProps {
  id: string
}

export async function getDiscussion({ id }: editDiscussionProps): Promise<DiscussionEntryProps[]> {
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

export async function editDiscussion(formData: FormData, { id }: editDiscussionProps): Promise<void> {
  const discussionRef = doc(firestore, 'discussions', id);

  await updateDoc(discussionRef, {
    id: id,
    title: titleFromForm(formData, 'editDiscussionTitle'),
    status: statusFromForm(formData, 'editDiscussionStatus'),
    start: validateTimestamp(formData.get('editDiscussionStart'), 'Start date'),
    end: validateTimestamp(formData.get('editDiscussionEnd'), 'End date'),
    discussiontopicid: numberFromForm(formData, 'editDiscussionDiscussionTopic', 'Discussion topic'),
  });
}
