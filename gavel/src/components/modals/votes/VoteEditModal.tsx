import { Field } from '@/components/fields/Field';
import { Label } from '@/components/fields/Label';
import { Select } from '@/components/fields/Select';
import { PrimaryButton } from '@/components/buttons/PrimaryButton';
import { SecondaryButton } from '@/components/buttons/SecondaryButton';
import { useState } from "react";

export function VoteAddModal() {
  return (
    <dialog aria-label="voteEditModal" id="voteEditModal" className="flex flex-col max-h-md max-w-md bg-white rounded-xl border border-border-subtle">
      <div aria-label="voteEditModalInfo"></div>
    </dialog>
  )
}
