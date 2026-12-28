import { doc, getDoc } from 'firebase/firestore';
import { firestore } from '@/firebase';
import type { LegislatorEntryProps } from '@/components/entries/legislators/LegislatorEntry';

interface informationLegislatorProps {
  id: string
}

export async function getLegislator({ id }: informationLegislatorProps): Promise<LegislatorEntryProps[]> {
  const legislatorRef = doc(firestore, 'legislators', id);
  const legislatorsSnap = await getDoc(legislatorRef);

  if (!legislatorsSnap.exists()) return [];

  const data = legislatorsSnap.data();

  return [{
    legislatorid: data.legislatorid ?? legislatorsSnap.id,
    forumusername: data.forumusername ?? '',
    discordusername: data.discordusername ?? '',
    mainnation: data.mainnation ?? '',
    regionnation: data.regionnation ?? '',
    caucus: (data.caucus as 'The Cakeists' | 'The Pieists' | 'The Ice Creamists' | 'Independent') ?? 'Independent',
    },];
}
