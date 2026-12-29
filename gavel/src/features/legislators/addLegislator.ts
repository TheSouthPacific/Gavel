import { collection, where, query, limit, doc, getDocs, setDoc } from 'firebase/firestore';
import { firestore } from '@/firebase';
import { validateLegislatorID, forumUsernameFromForm, discordUsernameFromForm, mainNationFromForm, regionNationFromForm, caucusFromForm } from '@/utilities/legislatorsUtilities'

export async function addLegislator(formData: FormData): Promise<void> {
  const legislatorID = validateLegislatorID(formData.get('addLegislatorID'));
  const legislatorsRef = collection(firestore, 'legislators');
  const q = query(legislatorsRef, where('id', '==', legislatorID), limit(1));
  const querySnapshot = await getDocs(q);

  if (!querySnapshot.empty) {
    throw new Error('Legislator entry with this Legislator ID already exists');
  }

  const legislatorRef = doc(firestore, 'legislators', legislatorID);
  await setDoc(legislatorRef, {
    id: legislatorID,
    forumusername: forumUsernameFromForm(formData, 'addLegislatorForumUsername'),
    discordusername: discordUsernameFromForm(formData, 'addLegislatorDiscordUsername'),
    mainnation: mainNationFromForm(formData, 'addLegislatorMainNation'),
    regionnation: regionNationFromForm(formData, 'addLegislatorRegionNation'),
    caucus: caucusFromForm(formData, 'addLegislatorCaucus'),
  });
}
