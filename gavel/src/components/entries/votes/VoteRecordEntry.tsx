export interface VoteRecordEntryProps {
  legislatorid: string;
  forumusername: string;
}

interface VoteRecordEntryChoiceProps extends VoteRecordEntryProps {
  selectedChoice?: 'Aye' | 'Nay' | 'Abstain' | 'Absent';
}

export function VoteRecordEntry({ legislatorid, forumusername, selectedChoice }: VoteRecordEntryChoiceProps) {
  const fieldName = `voteRecord.${legislatorid}`;

  return (
    <tr className="align-top border-b border-border-subtle">
      <td className="align-middle text-center px-3 py-2.5">{forumusername}</td>
      <td className="align-middle text-center px-3 py-2.5">{legislatorid}</td>
      <td className="align-middle text-center px-3 py-2.5"><input type="radio" id={`${legislatorid}-aye`} name={fieldName} value="Aye" defaultChecked={selectedChoice === 'Aye'} required /></td>
      <td className="align-middle text-center px-3 py-2.5"><input type="radio" id={`${legislatorid}-nay`} name={fieldName} value="Nay" defaultChecked={selectedChoice === 'Nay'} required /></td>
      <td className="align-middle text-center px-3 py-2.5"><input type="radio" id={`${legislatorid}-abstain`} name={fieldName} value="Abstain" defaultChecked={selectedChoice === 'Abstain'} required /></td>
      <td className="align-middle text-center px-3 py-2.5"><input type="radio" id={`${legislatorid}-absent`} name={fieldName} value="Absent" defaultChecked={selectedChoice === 'Absent'} required /></td>
    </tr>
  )
}
