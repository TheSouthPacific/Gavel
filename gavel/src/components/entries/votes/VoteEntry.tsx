import { LinkButton } from '@/components/buttons/LinkButton'
import { EditButton } from '@/components/buttons/EditButton'
import { DeleteButton } from '@/components/buttons/DeleteButton'
import { InformationButton } from '@/components/buttons/InformationButton';

export interface VoteEntryProps {
  id: string;
  title: string;
  status: 'Passed' | 'At Vote' | 'Failed';
  type: 'Standard' | 'Constitutional' | 'Appointment' | 'Nomination';
  start: Date;
  end: Date;
  turnout: number;
  aye: number;
  nay: number;
  abstain: number;
  absent: number;
  thecakeiststurnout: number;
  thepieiststurnout: number;
  theicecreamiststurnout: number;
  independentturnout: number;
  votetopicid: number;
  debatetopicid: number;
}

interface VoteEntryFunctionsProps extends VoteEntryProps {
  onInformation: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

const cellClass = "align-middle text-center px-3 py-2.5";

// function formatDateTime(date: Date) {
//   return date.toLocaleString("en-GB", {
//     timeZone: "UTC",
//     year: "numeric",
//     month: "short",
//     day: "2-digit",
//     hour: "2-digit",
//     minute: "2-digit",
//     hour12: false,
//     timeZoneName: "short",
//   });
// }

function setStatusColour(status: "Passed" | "At Vote" | "Failed") {
  if (status === "Passed") {
    return "text-primarygreen";
  }
  else if (status === "At Vote") {
    return "text-primaryamber";
  }
  else if (status === "Failed") {
    return "text-primaryred";
  }
  else {
    return "";
  }
}

export function VoteEntry({ id, title, status, type, start, end, turnout, aye, nay, abstain, absent, votetopicid, debatetopicid, onInformation, onEdit, onDelete }: VoteEntryFunctionsProps) {
  return (
    <tr className="align-top border-b border-border-subtle">
      <td className={cellClass}>{id}</td>
      <td className={cellClass}>{title}</td>
      <td className={`${setStatusColour(status)} ${cellClass}`}>{status}</td>
      <td className={`italic ${cellClass}`}>{type}</td>
      {/* <td className={cellClass}>{formatDateTime(start)}</td>
      <td className={cellClass}>{formatDateTime(end)}</td> */}
      <td className={cellClass}>{start.toUTCString()}</td>
      <td className={cellClass}>{end.toUTCString()}</td>
      <td className={`font-bold ${cellClass}`}>{turnout}</td>
      <td className={`font-bold text-primarygreen ${cellClass}`}>{aye}</td>
      <td className={`font-bold text-primaryred ${cellClass}`}>{nay}</td>
      <td className={`font-bold text-primaryamber ${cellClass}`}>{abstain}</td>
      <td className={`font-bold ${cellClass}`}>{absent}</td>
      <td className={cellClass}>
        <LinkButton link={`https://thesouthpacific.org/t/${votetopicid}`} type="Vote" />
      </td>
      <td className={cellClass}>
        <LinkButton link={`https://thesouthpacific.org/t/${debatetopicid}`} type="Debate" />
      </td>
      <td className={cellClass}>
        <InformationButton onClick={() => onInformation(id)} />
      </td>
      <td className={cellClass}>
        <EditButton onClick={() => onEdit(id)} />
      </td>
      <td className={cellClass}>
        <DeleteButton onClick={() => onDelete(id)} />
      </td>
    </tr>
  );
}
