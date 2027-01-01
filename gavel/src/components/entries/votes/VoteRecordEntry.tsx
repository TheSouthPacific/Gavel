export interface VoteRecordEntryProps {
  legislatorid: string;
  forumusername: string;
}

interface VoteRecordEntryChoiceProps extends VoteRecordEntryProps {
  selectedChoice?: 'Aye' | 'Nay' | 'Abstain' | 'Absent';
  readOnly?: boolean;
}

export function VoteRecordEntry({ legislatorid, forumusername, selectedChoice, readOnly = false }: VoteRecordEntryChoiceProps) {
  return (
    <tr className="align-top border-b border-border-subtle">
      <td className="align-middle text-center px-3 py-2.5">{forumusername}</td>
      <td className="align-middle text-center px-3 py-2.5">{legislatorid}</td>
      <td className="align-middle text-center px-3 py-2.5"><input type="radio" id={`${legislatorid}-aye`} name={`voteRecord.${legislatorid}`} value="Aye" checked={readOnly ? selectedChoice === 'Aye' : undefined} defaultChecked={!readOnly && selectedChoice === 'Aye'} disabled={readOnly} required={!readOnly} onChange={readOnly ? () => {} : undefined} /></td>
      <td className="align-middle text-center px-3 py-2.5"><input type="radio" id={`${legislatorid}-nay`} name={`voteRecord.${legislatorid}`} value="Nay" checked={readOnly ? selectedChoice === 'Nay' : undefined} defaultChecked={!readOnly && selectedChoice === 'Nay'} disabled={readOnly} required={!readOnly} onChange={readOnly ? () => {} : undefined} /></td>
      <td className="align-middle text-center px-3 py-2.5"><input type="radio" id={`${legislatorid}-abstain`} name={`voteRecord.${legislatorid}`} value="Abstain" checked={readOnly ? selectedChoice === 'Abstain' : undefined} defaultChecked={!readOnly && selectedChoice === 'Abstain'} disabled={readOnly} required={!readOnly} onChange={readOnly ? () => {} : undefined} /></td>
      <td className="align-middle text-center px-3 py-2.5"><input type="radio" id={`${legislatorid}-absent`} name={`voteRecord.${legislatorid}`} value="Absent" checked={readOnly ? selectedChoice === 'Absent' : undefined} defaultChecked={!readOnly && selectedChoice === 'Absent'} disabled={readOnly} required={!readOnly} onChange={readOnly ? () => {} : undefined} /></td>
    </tr>
  )
}
