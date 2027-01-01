import { useEffect, useState } from 'react';
import { getLegislatorsList } from '@/features/votes/addVote';
import { VoteRecordEntry, type VoteRecordEntryProps } from '@/components/entries/votes/VoteRecordEntry';
import { ErrorOverlay } from '@/interface/layout/ErrorOverlay';

interface VotesRecordsTableProps {
  records?: Record<string, 'Aye' | 'Nay' | 'Abstain' | 'Absent'>;
  readOnly?: boolean;
}

export function VotesRecordsTable({ records = {}, readOnly = false }: VotesRecordsTableProps) {
  const [legislators, setLegislators] = useState<VoteRecordEntryProps[]>([]);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function fetchLegislators() {
      try {
        console.log("Fetching legislators");
        const data = await getLegislatorsList();
        setLegislators(data);
      } catch (err) {
        console.error("There was an error fetching legislators:", err);
        setError(true);
      }
    }

    fetchLegislators();
  }, []);

  if (error) {
    return <ErrorOverlay text="There was an error fetching legislators" />;
  }

  return (
    <div className="w-full max-h-72 overflow-y-auto overflow-x-hidden rounded-xl border border-border-subtle">
      <table aria-label="Votes records table" className="w-full table-auto border-collapse text-sm">
        <thead className="sticky top-0 z-10 bg-white">
          <tr className="border-b border-border-subtle">
            <th className="text-center px-3 py-2.5">Forum Username</th>
            <th className="text-center px-3 py-2.5">Legislator ID</th>
            <th className="text-center px-3 py-2.5">Aye</th>
            <th className="text-center px-3 py-2.5">Nay</th>
            <th className="text-center px-3 py-2.5">Abstain</th>
            <th className="text-center px-3 py-2.5">Absent</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border-subtle align-top">
          {legislators.map((legislator) => (
            <VoteRecordEntry key={legislator.legislatorid} {...legislator} selectedChoice={records[legislator.legislatorid]} readOnly={readOnly}/>
          ))}
        </tbody>
      </table>
    </div>
  );
}