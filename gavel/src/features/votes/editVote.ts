import { doc, updateDoc, getDoc } from 'firebase/firestore';
import { firestore } from '@/firebase';
import { convertTimestampToDate, validateTimestamp, numberFromForm, titleFromForm, statusFromForm, typeFromForm, voteRecordsFromForm, voteRecordsTotals, voteCaucusesValues } from '@/utilities/votesUtilities'
import type { VoteEntryProps } from '@/components/entries/votes/VoteEntry';
import { getAddLegislatorsList } from '@/features/votes/addVote';
import type { VoteChoice } from '@/utilities/votesUtilities';

interface editVoteProps {
  id: string
}

export async function getVote({ id }: editVoteProps): Promise<VoteEntryProps[]> {
  const voteRef = doc(firestore, 'votes', id);
  const votesSnap = await getDoc(voteRef);

  if (!votesSnap.exists()) return [];

  const data = votesSnap.data();

  return [{
      id: data.id ?? votesSnap.id,
      title: data.title ?? '',
      status: (data.status as 'Passed' | 'At Vote' | 'Failed') ?? 'At Vote',
      type: (data.type as 'Standard' | 'Constitutional' | 'Appointment' | 'Nomination') ?? 'Standard',
      start: convertTimestampToDate(data.start),
      end: convertTimestampToDate(data.end),
      turnout: data.turnout ?? 0,
      aye: data.aye ?? 0,
      nay: data.nay ?? 0,
      abstain: data.abstain ?? 0,
      absent: data.absent ?? 0,
      thecakeists: data.thecakeists ?? 0,
      thepieists: data.thepieists ?? 0,
      theicecreamists: data.theicecreamists ?? 0,
      independent: data.independent ?? 0,
      records: (data.records as Record<string, VoteChoice>) ?? {},
      votetopicid: data.votetopicid ?? 0,
      discussiontopicid: data.discussiontopicid ?? 0,
    },];
}

export async function editVote(formData: FormData, { id }: editVoteProps): Promise<void> {
  const voteRef = doc(firestore, 'votes', id);
  const legislators = await getAddLegislatorsList();
  const records = voteRecordsFromForm(formData, legislators.map((legislator) => legislator.legislatorid));
  const totals = voteRecordsTotals(records);
  const caucuses = await voteCaucusesValues(records);

  await updateDoc(voteRef, {
    id: id,
    title: titleFromForm(formData, 'editVoteTitle'),
    status: statusFromForm(formData, 'editVoteStatus'),
    type: typeFromForm(formData, 'editVoteType'),
    start: validateTimestamp(formData.get('editVoteStart'), 'Start date'),
    end: validateTimestamp(formData.get('editVoteEnd'), 'End date'),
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
    votetopicid: numberFromForm(formData, 'editVoteVoteTopic', 'Vote topic'),
    discussiontopicid: numberFromForm(formData, 'editVoteDiscussionTopic', 'Discussion topic'),
  });
}
