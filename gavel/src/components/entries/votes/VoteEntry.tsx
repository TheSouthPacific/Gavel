import { LinkButton } from '@/components/buttons/LinkButton'
import { EditButton } from '@/components/buttons/EditButton'
import { DeleteButton } from '@/components/buttons/DeleteButton'

export interface VoteEntryProps {
  id: string;
  title: string;
  status: "Passed" | "At Vote" | "Failed";
  start: Date;
  end: Date;
  turnout: number;
  aye: number;
  nay: number;
  abstain: number;
  didnotvote: number;
  votetopic: number;
  debatetopic: number;
}

const cellClass = "align-middle text-center px-3 py-2.5";

function formatDateTime(date: Date) {
  return date.toLocaleString("en-GB", {
    timeZone: "UTC",
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZoneName: "short",
  });
}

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

export function VoteEntry({ id, title, status, start, end, turnout, aye, nay, abstain, didnotvote, votetopic, debatetopic }: VoteEntryProps) {
  return (
    <tr className="align-top border-b border-border-subtle">
      <td className={cellClass}>{id}</td>
      <td className={cellClass}>{title}</td>
      <td className={`${setStatusColour(status)} ${cellClass}`}>{status}</td>
      <td className={cellClass}>{formatDateTime(start)}</td>
      <td className={cellClass}>{formatDateTime(end)}</td>
      <td className={`font-bold ${cellClass}`}>{turnout}</td>
      <td className={`font-bold text-primarygreen ${cellClass}`}>{aye}</td>
      <td className={`font-bold text-primaryred ${cellClass}`}>{nay}</td>
      <td className={`font-bold text-primaryamber ${cellClass}`}>{abstain}</td>
      <td className={`font-bold ${cellClass}`}>{didnotvote}</td>
      <td className={cellClass}>
        <LinkButton link={`https://thesouthpacific.org/t/${votetopic}`} type="Vote" />
      </td>
      <td className={cellClass}>
        <LinkButton link={`https://thesouthpacific.org/t/${debatetopic}`} type="Debate" />
      </td>
      <td className={cellClass}>
        <EditButton entryID={id} />
      </td>
      <td className={cellClass}>
        <DeleteButton modalID="voteDeleteDialogue" entryID={id} />
      </td>
    </tr>
  );
}
