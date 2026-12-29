import { collection, getDocs } from 'firebase/firestore';
import { firestore } from '@/firebase';
import type { LegislatorEntryProps } from '@/components/entries/legislators/LegislatorEntry';

export async function getLegislators(): Promise<LegislatorEntryProps[]> {
  const querySnapshot = await getDocs(collection(firestore, 'legislators'));

  return querySnapshot.docs
    .filter((doc) => doc.id !== 'template')
    .map((doc) => {
      const data = doc.data();

      return {
        legislatorid: data.legislatorid ?? doc.id,
        forumusername: data.forumusername ?? '',
        discordusername: data.discordusername ?? '',
        mainnation: data.mainnation ?? '',
        regionnation: data.regionnation ?? '',
        caucus: (data.caucus as 'The Cakeists' | 'The Ice Creamists' | 'The Pieists' | 'Independent') ?? 'Independent',
      };
    });
}
