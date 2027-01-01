import { collection, getDocs } from 'firebase/firestore';
import { firestore } from '@/firebase';
import { convertTimestampToDate } from '@/utilities/votesUtilities'
import type { VoteEntryProps } from '@/components/entries/votes/VoteEntry';

export async function getVotes(): Promise<VoteEntryProps[]> {
  const querySnapshot = await getDocs(collection(firestore, 'votes'));

  return querySnapshot.docs
    .filter((doc) => doc.id !== 'template')
    .sort((a, b) => b.id.localeCompare(a.id, undefined, { numeric: true }))
    .map((doc) => {
      const data = doc.data();

      return {
        id: data.id ?? doc.id,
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
        thecakeiststurnout: data.thecakeiststurnout ?? 0,
        thepieiststurnout: data.thepieiststurnout ?? 0,
        theicecreamiststurnout: data.theicecreamiststurnout ?? 0,
        independentturnout: data.independentturnout ?? 0,
        records: data.records ?? {},
        votetopicid: data.votetopicid ?? 0,
        discussiontopicid: data.discussiontopicid ?? 0,
      };
    });
}
