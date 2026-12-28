import { LinkButton } from '@/components/buttons/LinkButton'
import { EditButton } from '@/components/buttons/EditButton'
import { DeleteButton } from '@/components/buttons/DeleteButton'
import { InformationButton } from '@/components/buttons/InformationButton';

export interface LegislatorEntryProps {
  legislatorid: string;
  forumusername: string;
  discordusername: string;
  mainnation: string;
  regionnation: string;
  caucus: 'The Cakeists' | 'The Ice Creamists' | 'The Pieists' | 'Independent';
}

interface LegislatorEntryFunctionsProps extends LegislatorEntryProps {
  onInformation: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

const cellClass = "align-middle text-center px-3 py-2.5";

function setCaucusColour(caucus: "The Cakeists" | "The Ice Creamists" | "The Pieists" | "Independent") {
  if (caucus === "The Cakeists") {
    return "text-the-cakeists";
  }
  else if (caucus === "The Ice Creamists") {
    return "text-the-ice-creamists";
  }
  else if (caucus === "The Pieists") {
    return "text-the-pieists";
  }
  else if (caucus === "Independent") {
    return "text-independent";
  }
  else {
    return "";
  }
}

export function LegislatorEntry({ legislatorid, forumusername, discordusername, mainnation, regionnation, caucus, onInformation, onEdit, onDelete }: LegislatorEntryFunctionsProps) {
  return (
    <tr className="align-top border-b border-border-subtle">
      <td className={cellClass}>{legislatorid}</td>
      <td className={cellClass}>{forumusername}</td>
      <td className={cellClass}>{discordusername}</td>
      <td className={cellClass}>{mainnation}</td>
      <td className={cellClass}>{regionnation}</td>
      <td className={`${setCaucusColour(caucus)} ${cellClass}`}>{caucus}</td>
      <td className={cellClass}>
        <LinkButton link={`https://thesouthpacific.org/u/${forumusername.toLowerCase()}`} type="Vote" />
      </td>
      <td className={cellClass}>
        <InformationButton onClick={() => onInformation(legislatorid)} />
      </td>
      <td className={cellClass}>
        <EditButton onClick={() => onEdit(legislatorid)} />
      </td>
      <td className={cellClass}>
        <DeleteButton onClick={() => onDelete(legislatorid)} />
      </td>
    </tr>
  );
}
