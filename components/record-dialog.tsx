'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { X } from 'lucide-react'
import type { IamsRecord } from '@/lib/iams-store'

const departments = ['Poultry', 'Farm Operations', 'Livestock', 'Grain & Commodities', 'Transport & Logistics', 'Finance & Budgets', 'Inventory']

const recordSchema = z.object({
  title: z.string().trim().min(2, 'Enter a record title.').max(120, 'Keep the title under 120 characters.'),
  details: z.string().trim().min(2, 'Enter a description or quantity.').max(1200, 'Keep the description under 1,200 characters.'),
  department: z.string().min(1),
  amount: z.string().refine((value) => value === '' || (Number.isFinite(Number(value)) && Number(value) >= 0), 'Enter a non-negative amount.'),
})

type FormValues = z.infer<typeof recordSchema>
type RecordPayload = Omit<IamsRecord, 'id' | 'createdAt' | 'createdBy' | 'createdRole' | 'status'> & { status?: string }

export function RecordDialog({ module, onClose, onSave }: { module: string; onClose: () => void; onSave: (payload: RecordPayload) => void }) {
  const [attachment, setAttachment] = useState<File | null>(null)
  const [error, setError] = useState('')
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormValues>({
    resolver: zodResolver(recordSchema),
    defaultValues: { title: '', details: '', department: departments.includes(module) ? module : 'General', amount: '' },
  })

  const submit = (values: FormValues) => {
    const needsApproval = /purchase|stock adjustment|write-off|expenditure|animal disposal|trip completion/i.test(`${module} ${values.title}`)
    onSave({
      module,
      title: values.title,
      details: values.details,
      department: values.department,
      amount: values.amount ? Number(values.amount) : undefined,
      fileName: attachment?.name,
      status: needsApproval ? 'Pending approval' : 'Recorded',
    })
    onClose()
  }

  return <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/45 p-0 backdrop-blur-[2px] sm:items-center sm:p-5" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
    <section role="dialog" aria-modal="true" aria-labelledby="record-title" className="w-full max-w-lg rounded-t-2xl border border-border bg-card p-5 shadow-2xl sm:rounded-2xl sm:p-6">
      <header className="mb-5 flex items-start justify-between"><div><p className="text-xs font-semibold uppercase tracking-[.12em] text-primary">New {module} record</p><h2 id="record-title" className="mt-1 text-xl font-semibold">Capture an operation</h2></div><button className="rounded-lg p-2 text-muted-foreground hover:bg-muted" aria-label="Close dialog" onClick={onClose}><X size={18}/></button></header>
      <form className="flex flex-col gap-4" onSubmit={handleSubmit(submit)}>
        <label className="grid gap-1.5 text-sm font-medium">Record title<input autoFocus {...register('title')} aria-invalid={!!errors.title} placeholder="e.g. Feed delivery received" className="h-11 rounded-lg border border-input bg-background px-3 font-normal outline-none focus:ring-2 focus:ring-ring"/>{errors.title&&<span className="text-xs font-normal text-destructive">{errors.title.message}</span>}</label>
        <label className="grid gap-1.5 text-sm font-medium">Description / quantity<textarea {...register('details')} aria-invalid={!!errors.details} placeholder="Enter a quantity, note or operational detail" rows={3} className="resize-y rounded-lg border border-input bg-background px-3 py-2.5 font-normal outline-none focus:ring-2 focus:ring-ring"/>{errors.details&&<span className="text-xs font-normal text-destructive">{errors.details.message}</span>}</label>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2"><label className="grid gap-1.5 text-sm font-medium">Department<select {...register('department')} className="h-11 rounded-lg border border-input bg-background px-3 font-normal">{['General', ...departments].map((department) => <option key={department}>{department}</option>)}</select></label><label className="grid gap-1.5 text-sm font-medium">Amount (USD, optional)<input type="number" min="0" step="0.01" {...register('amount')} placeholder="0.00" className="h-11 rounded-lg border border-input bg-background px-3 font-normal"/>{errors.amount&&<span className="text-xs font-normal text-destructive">{errors.amount.message}</span>}</label></div>
        <label className="grid gap-1.5 text-sm font-medium">Attachment<input type="file" onChange={(event) => setAttachment(event.target.files?.[0] ?? null)} className="w-full rounded-lg border border-input bg-background p-2 text-sm font-normal file:mr-3 file:rounded-md file:border-0 file:bg-secondary file:px-3 file:py-1.5 file:text-foreground"/><span className="text-xs font-normal text-muted-foreground">{attachment ? `${attachment.name} · ${Math.max(1, Math.round(attachment.size / 1024))} KB` : 'Prototype stores attachment metadata only.'}</span></label>
        {error&&<p role="alert" className="text-sm text-destructive">{error}</p>}
        <footer className="mt-1 flex justify-end gap-2"><button type="button" onClick={onClose} className="rounded-lg border border-border px-4 py-2.5 text-sm font-medium">Cancel</button><button disabled={isSubmitting} className="rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground disabled:opacity-60">Save record</button></footer>
      </form>
    </section>
  </div>
}
