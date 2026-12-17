'use client'

import { useState } from 'react'
import { CalendarDays, ClipboardPlus } from 'lucide-react'
import type { PoultryEntry } from '@/lib/iams-store'

type Template = {
  id: string
  name: string
  description: string
  milestones: number[]
}

const templates: Template[] = [
  { id: 'broiler', name: 'Broiler starter', description: 'Short-cycle planning milestones', milestones: [1, 7, 14, 21, 28] },
  { id: 'layer', name: 'Layer starter', description: 'Rearing milestones through point of lay', milestones: [1, 7, 14, 28, 42, 56, 84, 112] },
]

const dayLabel = (day: number) => day === 1 ? 'Day 1' : `Day ${day}`

export function VaccinationScheduleTemplates({
  batches,
  onApply,
}: {
  batches: PoultryEntry[]
  onApply: (batchId: string, startDate: string, template: Template) => void
}) {
  const [templateId, setTemplateId] = useState(templates[0].id)
  const [batchId, setBatchId] = useState('')
  const [startDate, setStartDate] = useState(() => new Date().toISOString().slice(0, 10))
  const [notice, setNotice] = useState('')
  const selectedTemplate = templates.find((template) => template.id === templateId) ?? templates[0]

  const applyTemplate = () => {
    if (!batchId || !startDate) {
      setNotice('Select a batch and schedule start date first.')
      return
    }
    onApply(batchId, startDate, selectedTemplate)
    setNotice(`${selectedTemplate.name} planning dates added to ${batchId}.`)
  }

  return (
    <section aria-labelledby="vaccination-template-title" className="mb-5 rounded-xl border border-border bg-muted/20 p-4 sm:p-5">
      <div className="flex items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"><CalendarDays size={19}/></span>
        <div>
          <h3 id="vaccination-template-title" className="font-semibold">Vaccination schedule templates</h3>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">Create a batch-specific planning checklist from age milestones.</p>
        </div>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <label className="grid gap-1.5 text-sm font-medium">Template<select value={templateId} onChange={(event) => setTemplateId(event.target.value)} className="h-10 rounded-lg border border-input bg-background px-3 text-sm"><option value="broiler">Broiler starter</option><option value="layer">Layer starter</option></select></label>
        <label className="grid gap-1.5 text-sm font-medium">Batch<select value={batchId} onChange={(event) => setBatchId(event.target.value)} className="h-10 rounded-lg border border-input bg-background px-3 text-sm"><option value="">Choose a batch</option>{batches.map((batch) => <option key={batch.id} value={batch.id}>{batch.id} · {batch.data.house || 'House not set'}</option>)}</select></label>
        <label className="grid gap-1.5 text-sm font-medium">Placement / start date<input type="date" value={startDate} onChange={(event) => setStartDate(event.target.value)} className="h-10 rounded-lg border border-input bg-background px-3 text-sm"/></label>
        <div className="flex items-end"><button type="button" onClick={applyTemplate} disabled={batches.length === 0} className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"><ClipboardPlus size={16}/>Apply template</button></div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2" aria-label={`${selectedTemplate.name} age milestones`}>{selectedTemplate.milestones.map((day) => <span key={day} className="rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium">{dayLabel(day)} · vet-defined</span>)}</div>
      <p role="note" className="mt-4 rounded-lg border border-border bg-background px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">Planning scaffold only—not a veterinary vaccination protocol. Milestones contain no vaccine or dose recommendations. Confirm products, timing, route, and any local requirements with your poultry veterinarian before use.</p>
      {batches.length === 0 && <p className="mt-2 text-xs text-muted-foreground">Register a batch before applying a schedule.</p>}
      {notice && <p role="status" className="mt-3 text-sm font-medium text-primary">{notice}</p>}
    </section>
  )
}
