import { LinkButton } from '@/components/buttons/LinkButton'
import { EditButton } from '@/components/buttons/EditButton'
import { DeleteButton } from '@/components/buttons/DeleteButton'
import { InformationButton } from '@/components/buttons/InformationButton';
import { RecordButton } from '@/components/buttons/RecordButton';
import { formatTimestampLocal } from '@/utilities/votesUtilities';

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
  records?: Record<string, 'Aye' | 'Nay' | 'Abstain' | 'Absent'>;
  votetopicid: number;
  discussiontopicid: number;
}

interface VoteEntryFunctionsProps extends VoteEntryProps {
  canManage: boolean;
  onRecord: (id: string) => void;
  onInformation: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

const cellClass = "align-middle text-center px-3 py-2.5";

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

export function VoteEntry({ id, title, status, type, start, end, turnout, aye, nay, abstain, absent, votetopicid, discussiontopicid, canManage, onRecord, onInformation, onEdit, onDelete }: VoteEntryFunctionsProps) {
  return (
    <tr className="align-top border-b border-border-subtle">
      <td className={cellClass}>{id}</td>
      <td className={cellClass}>{title}</td>
      <td className={`${setStatusColour(status)} ${cellClass}`}>{status}</td>
      <td className={`italic ${cellClass}`}>{type}</td>
      <td className={cellClass}>{formatTimestampLocal(start)}</td>
      <td className={cellClass}>{formatTimestampLocal(end)}</td>
      <td className={`font-bold ${cellClass}`}>{turnout}</td>
      <td className={`font-bold text-primarygreen ${cellClass}`}>{aye}</td>
      <td className={`font-bold text-primaryred ${cellClass}`}>{nay}</td>
      <td className={`font-bold text-primaryamber ${cellClass}`}>{abstain}</td>
      <td className={`font-bold ${cellClass}`}>{absent}</td>
      <td className={cellClass}>
        <LinkButton link={`https://thesouthpacific.org/t/${votetopicid}`} type="Vote" />
      </td>
      <td className={cellClass}>
        <LinkButton link={`https://thesouthpacific.org/t/${discussiontopicid}`} type="Discussion" />
      </td>
      <td className={cellClass}>
        <RecordButton onClick={() => onRecord(id)} />
      </td>
      <td className={cellClass}>
        <InformationButton onClick={() => onInformation(id)} />
      </td>
      {canManage && (
        <td className={cellClass}>
          <EditButton onClick={() => onEdit(id)} />
        </td>
      )}
      {canManage && (
        <td className={cellClass}>
          <DeleteButton onClick={() => onDelete(id)} />
        </td>
      )}
    </tr>
  );
}
