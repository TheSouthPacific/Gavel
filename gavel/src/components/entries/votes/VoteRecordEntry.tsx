export interface VoteRecordEntryProps {
  legislatorid: string;
  forumusername: string;
}

export function VoteRecordEntry({ legislatorid, forumusername }: VoteRecordEntryProps) {
  const fieldName = `voteRecord.${legislatorid}`;

  return (
    <tr className="align-top border-b border-border-subtle">
      <td className="align-middle text-center px-3 py-2.5">{forumusername}</td>
      <td className="align-middle text-center px-3 py-2.5"><input type="radio" id={`${legislatorid}-aye`} name={fieldName} value="Aye" required /></td>
      <td className="align-middle text-center px-3 py-2.5"><input type="radio" id={`${legislatorid}-nay`} name={fieldName} value="Nay" required /></td>
      <td className="align-middle text-center px-3 py-2.5"><input type="radio" id={`${legislatorid}-abstain`} name={fieldName} value="Abstain" required /></td>
      <td className="align-middle text-center px-3 py-2.5"><input type="radio" id={`${legislatorid}-absent`} name={fieldName} value="Absent" required /></td>
    </tr>
  )
}
