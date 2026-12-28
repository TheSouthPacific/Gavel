import { useState } from 'react';
import { Footer } from '@/interface/layout/app/Footer';
import { Header } from '@/interface/layout/app/Header';
import { LegislatorsTable } from '@/components/tables/legislators/LegislatorsTable';
import { LegislatorAddModal } from '@/components/modals/legislators/LegislatorAddModal';
import { LegislatorInformationModal } from '@/components/modals/legislators/LegislatorInformationModal';
import { LegislatorEditModal } from '@/components/modals/legislators/LegislatorEditModal';
import { LegislatorDeleteDialogue } from '@/components/dialogues/legislators/LegislatorDeleteDialogue';
// import { ConstructionOverlay } from '@/interface/layout/ConstructionOverlay';

export function Legislators() {
  const [informationLegislatorID, setInformationLegislatorID] = useState<string | null>(null);
  const [editLegislatorID, setEditLegislatorID] = useState<string | null>(null);
  const [deleteLegislatorID, setDeleteLegislatorID] = useState<string | null>(null);
  const [refreshVersion, setRefreshVersion] = useState(0);

  function refreshLegislators() {
    setRefreshVersion((current) => current + 1);
  }

  return (
    <div className="flex h-full w-full min-h-0 flex-col overflow-hidden">
      <Header title="Legislators" />

      <div className="flex flex-col h-full w-full min-h-0 min-w-0 overflow-x-auto overflow-y-hidden px-3 py-3 sm:px-4 md:overflow-auto">
        <LegislatorsTable refreshVersion={refreshVersion} onInformation={(id) => setInformationLegislatorID(id)} onEdit={(id) => setEditLegislatorID(id)} onDelete={(id) => setDeleteLegislatorID(id)} />
      </div>

      {/* <ConstructionOverlay /> */}

      <LegislatorAddModal onRefresh={refreshLegislators} />
      <LegislatorInformationModal id={informationLegislatorID} onClose={() => setInformationLegislatorID(null)} />
      <LegislatorEditModal id={editLegislatorID} onClose={() => setEditLegislatorID(null)} onRefresh={refreshLegislators} />
      <LegislatorDeleteDialogue id={deleteLegislatorID} onClose={() => setDeleteLegislatorID(null)} onRefresh={refreshLegislators} />

      <Footer />
    </div>
  );
}
