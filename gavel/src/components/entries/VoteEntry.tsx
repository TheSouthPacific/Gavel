import { LinkButton } from '@/components/buttons/LinkButton'

export interface VoteEntryProps {
  id: `A${string}`;
  title: string;
  status: "Passed" | "Failed";
  start: Date;
  end: Date;
  turnout: number;
  aye: number;
  nay: number;
  abstain: number;
  didnotvote: number;
  votetopic: `https://thesouthpacific.org/t/${number}`;
  debatetopic: `https://thesouthpacific.org/t/${number}`;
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

export function VoteEntry({ id, title, status, start, end, turnout, aye, nay, abstain, didnotvote, votetopic, debatetopic }: VoteEntryProps) {
  return (
    <tr className="align-top border-b border-border-subtle">
      <td className={cellClass}>{id}</td>
      <td className={cellClass}>{title}</td>
      <td className={cellClass}>{status}</td>
      <td className={cellClass}>{formatDateTime(start)}</td>
      <td className={cellClass}>{formatDateTime(end)}</td>
      <td className={`font-bold ${cellClass}`}>{turnout}</td>
      <td className={`font-bold text-primarygreen ${cellClass}`}>{aye}</td>
      <td className={`font-bold text-primaryred ${cellClass}`}>{nay}</td>
      <td className={`font-bold text-primaryamber ${cellClass}`}>{abstain}</td>
      <td className={`font-bold ${cellClass}`}>{didnotvote}</td>
      <td className={cellClass}>
        <LinkButton link={votetopic} />
      </td>
      <td className={cellClass}>
        <LinkButton link={debatetopic} />
      </td>
    </tr>
  );
}
