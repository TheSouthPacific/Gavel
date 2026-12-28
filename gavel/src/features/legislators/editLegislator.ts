import { doc, updateDoc, getDoc } from 'firebase/firestore';
import { firestore } from '@/firebase';
import type { LegislatorEntryProps } from '@/components/entries/legislators/LegislatorEntry';
import { forumUsernameFromForm, discordUsernameFromForm, mainNationFromForm, regionNationFromForm, caucusFromForm } from '@/utilities/legislatorsUtilities'

interface editLegislatorProps {
  id: string
}

export async function getLegislator({ id }: editLegislatorProps): Promise<LegislatorEntryProps[]> {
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

export async function editLegislator(formData: FormData, { id }: editLegislatorProps): Promise<void> {
  const legislatorRef = doc(firestore, 'legislators', id);

  await updateDoc(legislatorRef, {
    id: id,
    forumusername: forumUsernameFromForm(formData, 'editLegislatorForumUsername'),
    discordusername: discordUsernameFromForm(formData, 'editLegislatorDiscordUsername'),
    mainnation: mainNationFromForm(formData, 'editLegislatorMainNation'),
    regionnation: regionNationFromForm(formData, 'editLegislatorRegionNation'),
    caucus: caucusFromForm(formData, 'editLegislatorCaucus'),
  });
}
