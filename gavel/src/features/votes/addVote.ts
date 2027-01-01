import { collection, where, query, limit, doc, getDocs, setDoc } from 'firebase/firestore';
import { firestore } from '@/firebase';
import { validateVoteID, validateTimestamp, numberFromForm, titleFromForm, statusFromForm, typeFromForm, voteRecordsFromForm, voteRecordsTotals, voteCaucusesValues } from '@/utilities/votesUtilities'
import type { VoteRecordEntryProps } from '@/components/entries/votes/VoteRecordEntry';

export async function addVote(formData: FormData): Promise<void> {
  const voteID = validateVoteID(formData.get('addVoteID'));
  const votesRef = collection(firestore, 'votes');
  const q = query(votesRef, where('id', '==', voteID), limit(1));
  const querySnapshot = await getDocs(q);

  if (!querySnapshot.empty) {
    throw new Error('Vote entry with this Vote ID already exists');
  }

  const voteRef = doc(firestore, 'votes', voteID);
  const legislators = await getAddLegislatorsList();
  const records = voteRecordsFromForm(formData, legislators.map((legislator) => legislator.legislatorid));
  const totals = voteRecordsTotals(records);
  const caucuses = await voteCaucusesValues(records);

  await setDoc(voteRef, {
    id: voteID,
    title: titleFromForm(formData, 'addVoteTitle'),
    status: statusFromForm(formData, 'addVoteStatus'),
    type: typeFromForm(formData, 'addVoteType'),
    start: validateTimestamp(formData.get('addVoteStart'), 'Start'),
    end: validateTimestamp(formData.get('addVoteEnd'), 'End'),
    records,
    turnout: totals.turnout,
    aye: totals.aye,
    nay: totals.nay,
    abstain: totals.abstain,
    absent: totals.absent,
    thecakeists: caucuses.thecakeists,
    thepieists: caucuses.thepieists,
    theicecreamists: caucuses.theicecreamists,
    independent: caucuses.independent,
    votetopicid: numberFromForm(formData, 'addVoteVoteTopic', 'Vote topic'),
    discussiontopicid: numberFromForm(formData, 'addVoteDiscussionTopic','Discussion topic'),
  });
}

export async function getAddLegislatorsList(): Promise<VoteRecordEntryProps[]> {
  const querySnapshot = await getDocs(collection(firestore, 'legislators'));

  return querySnapshot.docs
    .filter((doc) => doc.id !== 'template')
    .map((legislatorDoc): VoteRecordEntryProps => {
      const data = legislatorDoc.data();
      return {
        legislatorid: String(data.legislatorid ?? legislatorDoc.id),
        forumusername: String(data.forumusername ?? '').trim(),
      };
    })
    .filter((legislator) => legislator.legislatorid && legislator.forumusername)
    .sort((a, b) =>
      a.forumusername.localeCompare(b.forumusername, undefined, { sensitivity: 'base' }),
    );
}
