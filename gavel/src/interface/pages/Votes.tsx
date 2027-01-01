import { useState } from 'react';
import { Footer } from '@/interface/layout/app/Footer';
import { Header } from '@/interface/layout/app/Header';
import { VotesTable } from '@/components/tables/votes/VotesTable';
import { VoteAddModal } from '@/components/modals/votes/VoteAddModal';
import { VoteInformationModal } from '@/components/modals/votes/VoteInformationModal';
import { VoteEditModal } from '@/components/modals/votes/VoteEditModal';
import { VoteRecordModal } from '@/components/modals/votes/VoteRecordModal';
import { VoteDeleteDialogue } from '@/components/dialogues/votes/VoteDeleteDialogue';
import { useAuth } from '@/features/auth/useAuth';
// import { VotesSearchForm } from '@/components/forms/votes/VotesSearchForm';
// import { ConstructionOverlay } from '@/interface/layout/ConstructionOverlay';

export function Votes() {
  const { isAuthenticated } = useAuth();
  const [informationVoteID, setInformationVoteID] = useState<string | null>(null);
  const [editVoteID, setEditVoteID] = useState<string | null>(null);
  const [recordVoteID, setRecordVoteID] = useState<string | null>(null);
  const [deleteVoteID, setDeleteVoteID] = useState<string | null>(null);
  const [refreshVersion, setRefreshVersion] = useState(0);

  function refreshVotes() {
    setRefreshVersion((current) => current + 1);
  }

  return (
    <div className="flex h-full w-full min-h-0 flex-col overflow-hidden">
      <Header title="Votes" />

      <div className="flex min-h-0 flex-1 flex-col w-full min-w-0 overflow-hidden px-3 py-3 sm:px-4">
        <VotesTable canManage={isAuthenticated} refreshVersion={refreshVersion} onRecord={(id) => setRecordVoteID(id)} onInformation={(id) => setInformationVoteID(id)} onEdit={(id) => setEditVoteID(id)} onDelete={(id) => setDeleteVoteID(id)} />
      </div>

      {/* <div className="grid min-h-0 flex-1 overflow-y-auto md:grid-cols-[12rem_minmax(0,1fr)] md:overflow-hidden">
        <VotesSearchForm />

        <div className="flex flex-col min-h-0 min-w-0 overflow-x-auto overflow-y-hidden px-3 py-3 sm:px-4 md:overflow-auto">
          <VotesTable />
        </div>

      </div> */}

      {/* <ConstructionOverlay /> */}

      {isAuthenticated && <VoteAddModal onRefresh={refreshVotes} />}
      <VoteInformationModal id={informationVoteID} onClose={() => setInformationVoteID(null)} />
      <VoteRecordModal id={recordVoteID} onClose={() => setRecordVoteID(null)} />
      {isAuthenticated && <VoteEditModal id={editVoteID} onClose={() => setEditVoteID(null)} onRefresh={refreshVotes} />}
      {isAuthenticated && <VoteDeleteDialogue id={deleteVoteID} onClose={() => setDeleteVoteID(null)} onRefresh={refreshVotes} />}

      <Footer />
    </div>
  );
}
