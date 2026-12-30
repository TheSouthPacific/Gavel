import { LinkButton } from '@/components/buttons/LinkButton'
import { EditButton } from '@/components/buttons/EditButton'
import { DeleteButton } from '@/components/buttons/DeleteButton'
import { InformationButton } from '@/components/buttons/InformationButton';
import { formatTimestampLocal } from '@/utilities/votesUtilities';

export interface DiscussionEntryProps {
  id: string;
  title: string;
  status: 'Active' | 'Inactive';
  start: Date;
  end: Date;
  discussiontopicid: number;
}

interface DiscussionEntryFunctionsProps extends DiscussionEntryProps {
  canManage: boolean;
  onInformation: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

const cellClass = "align-middle text-center px-3 py-2.5";

function setStatusColour(status: 'Active' | 'Inactive') {
  if (status === "Active") {
    return "text-primaryprimary";
  }
  else if (status === "Inactive") {
    return "text-secondaryprimary";
  }
  else {
    return "";
  }
}

export function DiscussionEntry({ id, title, status, start, end, discussiontopicid, canManage, onInformation, onEdit, onDelete }: DiscussionEntryFunctionsProps) {
  return (
    <tr className="align-top border-b border-border-subtle">
      <td className={cellClass}>{id}</td>
      <td className={cellClass}>{title}</td>
      <td className={`${setStatusColour(status)} ${cellClass}`}>{status}</td>
      <td className={cellClass}>{formatTimestampLocal(start)}</td>
      <td className={cellClass}>{formatTimestampLocal(end)}</td>
      <td className={cellClass}>
        <LinkButton link={`https://thesouthpacific.org/t/${discussiontopicid}`} type="Discussion" />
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
