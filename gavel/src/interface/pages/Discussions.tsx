import { useState } from 'react';
import { Footer } from '@/interface/layout/app/Footer';
import { Header } from '@/interface/layout/app/Header';
import { DiscussionsTable } from '@/components/tables/discussions/DiscussionsTable';
import { DiscussionAddModal } from '@/components/modals/discussions/DiscussionAddModal';
import { DiscussionInformationModal } from '@/components/modals/discussions/DiscussionInformationModal';
import { DiscussionEditModal } from '@/components/modals/discussions/DiscussionEditModal';
import { DiscussionDeleteDialogue } from '@/components/dialogues/discussions/DiscussionDeleteDialogue';
import { useAuth } from '@/features/auth/useAuth';
// import { DiscussionsSearchForm } from '@/components/forms/discussions/DiscussionsSearchForm';
// import { ConstructionOverlay } from '@/interface/layout/ConstructionOverlay';

export function Discussions() {
  const { isAuthenticated } = useAuth();
  const [informationDiscussionID, setInformationDiscussionID] = useState<string | null>(null);
  const [editDiscussionID, setEditDiscussionID] = useState<string | null>(null);
  const [deleteDiscussionID, setDeleteDiscussionID] = useState<string | null>(null);
  const [refreshVersion, setRefreshVersion] = useState(0);

  function refreshDiscussions() {
    setRefreshVersion((current) => current + 1);
  }

  return (
    <div className="flex h-full w-full min-h-0 flex-col overflow-hidden">
      <Header title="Discussions" />

      <div className="flex flex-col h-full w-full min-h-0 min-w-0 overflow-x-auto overflow-y-hidden px-3 py-3 sm:px-4 md:overflow-auto">
        <DiscussionsTable canManage={isAuthenticated} refreshVersion={refreshVersion} onInformation={(id) => setInformationDiscussionID(id)} onEdit={(id) => setEditDiscussionID(id)} onDelete={(id) => setDeleteDiscussionID(id)} />
      </div>

      {/* <div className="grid min-h-0 flex-1 overflow-y-auto md:grid-cols-[12rem_minmax(0,1fr)] md:overflow-hidden">
        <DiscussionsSearchForm />

        <div className="flex flex-col min-h-0 min-w-0 overflow-x-auto overflow-y-hidden px-3 py-3 sm:px-4 md:overflow-auto">
          <DiscussionsTable />
        </div>

      </div> */}

      {/* <ConstructionOverlay /> */}

      {isAuthenticated && <DiscussionAddModal onRefresh={refreshDiscussions} />}
      <DiscussionInformationModal id={informationDiscussionID} onClose={() => setInformationDiscussionID(null)} />
      {isAuthenticated && <DiscussionEditModal id={editDiscussionID} onClose={() => setEditDiscussionID(null)} onRefresh={refreshDiscussions} />}
      {isAuthenticated && <DiscussionDeleteDialogue id={deleteDiscussionID} onClose={() => setDeleteDiscussionID(null)} onRefresh={refreshDiscussions} />}

      <Footer />
    </div>
  );
}
