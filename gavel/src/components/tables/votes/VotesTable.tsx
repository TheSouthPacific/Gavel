import { useEffect, useState } from 'react';
import { getVotes } from '@/features/votes/fetchVotes';
import { VoteEntry, type VoteEntryProps } from '@/components/entries/votes/VoteEntry';
import { LoadingOverlay } from '@/interface/layout/LoadingOverlay';
import { ErrorOverlay } from '@/interface/layout/ErrorOverlay';

interface VotesTableProps {
  refreshVersion: number;
  onInformation: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

export function VotesTable({ refreshVersion, onInformation, onEdit, onDelete }: VotesTableProps) {
  const [votes, setVotes] = useState<VoteEntryProps[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadVotes() {
      try {
        console.log("Fetching votes");
        const data = await getVotes();
        setVotes(data);
        setError(null);
      } catch (err) {
        console.error("There was an error fetching votes:", err);
        setError("Failed to fetch votes");
      } finally {
        setLoading(false);
      }
    }

    loadVotes();
  }, [refreshVersion]);

  if (loading) {
    return <LoadingOverlay text="Loading votes..." />;
  }

  if (error) {
    return <ErrorOverlay text="There was an error fetching votes" />;
  }

  return (
    <div className="h-full w-full min-w-6xl overflow-hidden rounded-xl border border-border-subtle">
      <table aria-label="Votes table" className="w-full min-w-6xl table-auto border-collapse text-sm">
        <thead>
          <tr className="border-b border-border-subtle">
            <th className="text-center px-3 py-2.5">ID</th>
            <th className="text-center px-3 py-2.5">Title</th>
            <th className="text-center px-3 py-2.5">Status</th>
            <th className="text-center px-3 py-2.5">Type</th>
            <th className="text-center px-3 py-2.5">Start</th>
            <th className="text-center px-3 py-2.5">End</th>
            <th className="text-center px-3 py-2.5">Turnout</th>
            <th className="text-center px-3 py-2.5">Aye</th>
            <th className="text-center px-3 py-2.5">Nay</th>
            <th className="text-center px-3 py-2.5">Abstain</th>
            <th className="text-center px-3 py-2.5">No Vote</th>
            <th className="text-center px-3 py-2.5">Vote</th>
            <th className="text-center px-3 py-2.5">Debate</th>
            <th className="text-center px-3 py-2.5">Information</th>
            <th className="text-center px-3 py-2.5">Edit</th>
            <th className="text-center px-3 py-2.5">Delete</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border-subtle align-top">
          {votes.map((vote) => (
            <VoteEntry key={vote.id} {...vote} onInformation={onInformation} onEdit={onEdit} onDelete={onDelete} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
