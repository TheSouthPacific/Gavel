import { collection, where, query, limit, doc, getDocs, setDoc } from 'firebase/firestore';
import { firestore } from '@/firebase';
import { validateDiscussionID, validateTimestamp, numberFromForm, titleFromForm, statusFromForm } from '@/utilities/discussionsUtilities'

export async function addDiscussion(formData: FormData): Promise<void> {
  const discussionID = validateDiscussionID(formData.get('addDiscussionID'));
  const discussionsRef = collection(firestore, 'discussions');
  const q = query(discussionsRef, where('id', '==', discussionID), limit(1));
  const querySnapshot = await getDocs(q);

  if (!querySnapshot.empty) {
    throw new Error('Discussion entry with this Discussion ID already exists');
  }

  const discussionRef = doc(firestore, 'discussions', discussionID);
  await setDoc(discussionRef, {
    id: discussionID,
    title: titleFromForm(formData, 'addDiscussionTitle'),
    status: statusFromForm(formData, 'addDiscussionStatus'),
    start: validateTimestamp(formData.get('addDiscussionStart'), 'Start'),
    end: validateTimestamp(formData.get('addDiscussionEnd'), 'End'),
    discussiontopicid: numberFromForm(formData, 'addDiscussionDiscussionTopic','Discussion topic'),
  });
}