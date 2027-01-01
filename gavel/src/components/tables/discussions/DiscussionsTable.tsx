import { useEffect, useState } from 'react';
import { getDiscussions } from '@/features/discussions/fetchDiscussions';
import { DiscussionEntry, type DiscussionEntryProps } from '@/components/entries/discussions/DiscussionEntry';
import { LoadingOverlay } from '@/interface/layout/LoadingOverlay';
import { ErrorOverlay } from '@/interface/layout/ErrorOverlay';

interface DiscussionsTableProps {
  canManage: boolean;
  refreshVersion: number;
  onInformation: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

export function DiscussionsTable({ canManage, refreshVersion, onInformation, onEdit, onDelete }: DiscussionsTableProps) {
  const [discussions, setDiscussions] = useState<DiscussionEntryProps[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function loadDiscussions() {
      try {
        console.log("Fetching discussions");
        const data = await getDiscussions();
        setDiscussions(data);
      } catch (err) {
        console.error("There was an error fetching discussions:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    loadDiscussions();
  }, [refreshVersion]);

  if (loading) {
    return <LoadingOverlay text="Loading discussions..." />;
  }

  if (error) {
    return <ErrorOverlay text="There was an error fetching discussions" />;
  }

  return (
    <div className="h-full min-h-0 w-full overflow-auto rounded-xl border border-border-subtle overscroll-contain">
      <table aria-label="Discussions table" className="w-full min-w-6xl table-auto border-collapse text-sm">
        <thead className="sticky top-0 z-10 bg-white">
          <tr className="border-b border-border-subtle">
            <th className="text-center px-3 py-2.5">ID</th>
            <th className="text-center px-3 py-2.5">Title</th>
            <th className="text-center px-3 py-2.5">Status</th>
            <th className="text-center px-3 py-2.5">Start</th>
            <th className="text-center px-3 py-2.5">End</th>
            <th className="text-center px-3 py-2.5">Discussion</th>
            <th className="text-center px-3 py-2.5">Information</th>
            {canManage && <th className="text-center px-3 py-2.5">Edit</th>}
            {canManage && <th className="text-center px-3 py-2.5">Delete</th>}
          </tr>
        </thead>
        <tbody className="divide-y divide-border-subtle align-top">
          {discussions.map((discussion) => (
            <DiscussionEntry key={discussion.id} {...discussion} canManage={canManage} onInformation={onInformation} onEdit={onEdit} onDelete={onDelete} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
