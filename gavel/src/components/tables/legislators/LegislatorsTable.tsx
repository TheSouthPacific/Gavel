import { useEffect, useState } from 'react';
import { getLegislators } from '@/features/legislators/fetchLegislators';
import { LegislatorEntry, type LegislatorEntryProps } from '@/components/entries/legislators/LegislatorEntry';
import { LoadingOverlay } from '@/interface/layout/LoadingOverlay';
import { ErrorOverlay } from '@/interface/layout/ErrorOverlay';

interface LegislatorsTableProps {
  canManage: boolean;
  refreshVersion: number;
  onInformation: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

export function LegislatorsTable({ canManage, refreshVersion, onInformation, onEdit, onDelete }: LegislatorsTableProps) {
  const [legislators, setLegislators] = useState<LegislatorEntryProps[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadLegislators() {
      try {
        console.log("Fetching legislators");
        const data = await getLegislators();
        setLegislators(data);
        setError(null);
      } catch (err) {
        console.error("There was an error fetching legislators:", err);
        setError("Failed to fetch legislators");
      } finally {
        setLoading(false);
      }
    }

    loadLegislators();
  }, [refreshVersion]);

  if (loading) {
    return <LoadingOverlay text="Loading legislators..." />;
  }

  if (error) {
    return <ErrorOverlay text="There was an error fetching legislators" />;
  }

  return (
    <div className="h-full min-h-0 w-full overflow-auto rounded-xl border border-border-subtle overscroll-contain">
      <table aria-label="Legislators table" className="w-full min-w-6xl table-auto border-collapse text-sm">
        <thead className="sticky top-0 z-10 bg-white">
          <tr className="border-b border-border-subtle">
            <th className="text-center px-3 py-2.5">Legislator ID</th>
            <th className="text-center px-3 py-2.5">Forum Username</th>
            <th className="text-center px-3 py-2.5">Discord Username</th>
            <th className="text-center px-3 py-2.5">Main Nation</th>
            <th className="text-center px-3 py-2.5">Region Nation</th>
            <th className="text-center px-3 py-2.5">Caucus</th>
            <th className="text-center px-3 py-2.5">Information</th>
            {canManage && <th className="text-center px-3 py-2.5">Edit</th>}
            {canManage && <th className="text-center px-3 py-2.5">Delete</th>}
          </tr>
        </thead>
        <tbody className="divide-y divide-border-subtle align-top">
          {legislators.map((legislator) => (
            <LegislatorEntry key={legislator.legislatorid} {...legislator} canManage={canManage} onInformation={onInformation} onEdit={onEdit} onDelete={onDelete} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
