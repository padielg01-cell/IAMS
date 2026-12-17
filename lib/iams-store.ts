'use client'

import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

export type DemoRole = 'Super Administrator' | 'Department Manager' | 'Supervisor' | 'Data Clerk' | 'Storekeeper' | 'Finance Officer' | 'Driver' | 'Auditor' | 'System Support'
export type IamsRecord = { id: string; module: string; title: string; details: string; amount?: number; status: string; department: string; createdAt: string; createdBy: string; createdRole: DemoRole; reason?: string; fileName?: string }
export type AuditEntry = { id: string; action: string; item: string; actor: string; role: DemoRole; at: string; before?: string; after?: string }
export type DemoAlert = { id: string; title: string; detail: string; severity: 'info' | 'warning' | 'critical'; owner: string; at: string; acknowledged: boolean; resolution?: string }
export type DemoUser = { id: string; name: string; email: string; role: DemoRole; department: string }
export type PoultryEntry = { id: string; kind: 'batch' | 'daily' | 'feed' | 'health' | 'environment' | 'growth' | 'sale' | 'cost'; createdAt: string; data: Record<string, string | number | boolean> }
export type FleetUnit = { id: string; registration: string; type: 'Truck' | 'Trailer'; model: string; insuranceExpiry: string; licenceExpiry: string; permitExpiry: string; status: string }
export type LogisticsDriver = { id: string; name: string; phone: string; licenceClass: string; licenceExpiry: string }
export type LogisticsTrip = { id: string; reference: string; driverId: string; vehicleId: string; trailerId: string; purchaseOrder: string; consignee: string; origin: string; destination: string; route: string; plannedDistanceKm: number; plannedTonnes: number; plannedDeparture: string; plannedArrival: string; actualDistanceKm: number; actualTonnes: number; status: string; gps: { lat: number; lon: number; updatedAt: string }; customsStatus: string }
export type LogisticsEvent = { id: string; tripId: string; type: string; at: string; reference: string; delayReason: string; fees: number; evidence: string }
export type LogisticsEntry = { id: string; tripId: string; kind: string; amount: number; quantity: number; unit: string; at: string; note: string }
export type LogisticsIncident = { id: string; tripId: string; type: string; at: string; details: string; evidence: string; status: string }
export type TransportState = { vehicles: FleetUnit[]; drivers: LogisticsDriver[]; trips: LogisticsTrip[]; events: LogisticsEvent[]; preDeparture: Record<string, Record<string, boolean>>; routeDocuments: Record<string, Record<string, boolean>>; routeHistory: Record<string, { lat: number; lon: number; at: string }[]>; geofences: { id: string; name: string; lat: number; lon: number; radiusKm: number }[]; expenses: LogisticsEntry[]; maintenance: LogisticsEntry[]; incidents: LogisticsIncident[]; deliveries: { id: string; tripId: string; receivedBy: string; signedAt: string; proof: string; deliveredTonnes: number }[] }
export type GrainParty = { id: string; name: string; location: string; contact: string }
export type GrainCommodity = { id: string; name: string; grades: string[]; maxMoisture: number; maxForeignMatter: number }
export type GrainStorage = { id: string; name: string; type: 'Silo' | 'Warehouse'; capacityTonnes: number }
export type GrainPurchaseOrder = { id: string; reference: string; supplierId: string; commodityId: string; grade: string; quantityTonnes: number; unitPrice: number; origin: string; storageId: string; contractReference: string; status: string; receivedTonnes: number; createdAt: string }
export type GrainReceipt = { id: string; reference: string; purchaseOrderId: string; lotId?: string; grossTonnes: number; tareTonnes: number; netTonnes: number; moisturePct: number; foreignMatterPct: number; infested: boolean; decision: 'Accept' | 'Reject' | 'Discount'; discountPct: number; createdAt: string }
export type GrainLot = { id: string; reference: string; purchaseOrderId: string; supplierId: string; commodityId: string; grade: string; origin: string; storageId: string; quantityTonnes: number; costPerTonne: number }
export type GrainMovement = { id: string; reference: string; kind: 'Receipt' | 'Issue' | 'Transfer' | 'Loss' | 'Adjustment'; lotId: string; quantityTonnes: number; fromStorageId: string; toStorageId: string; status: 'Recorded' | 'Pending approval' | 'Approved' | 'Rejected'; reason: string; createdAt: string; createdBy: string; createdRole: DemoRole; decidedBy?: string }
export type GrainSalesOrder = { id: string; reference: string; buyerId: string; commodityId: string; grade: string; quantityTonnes: number; unitPrice: number; status: string; dispatchedTonnes: number; createdAt: string }
export type GrainDispatch = { id: string; reference: string; salesOrderId: string; lotId: string; storageId: string; quantityTonnes: number; invoiceReference: string; invoiceAmount: number; margin: number; proofOfDelivery: string; deliveredAt?: string; createdAt: string }
export type GrainBalance = { id: string; kind: 'Debtor' | 'Creditor'; partyId: string; reference: string; amount: number; paidAmount: number; dueDate: string; createdAt: string }
export type GrainState = { suppliers: GrainParty[]; buyers: GrainParty[]; commodities: GrainCommodity[]; storage: GrainStorage[]; purchaseOrders: GrainPurchaseOrder[]; receipts: GrainReceipt[]; lots: GrainLot[]; movements: GrainMovement[]; salesOrders: GrainSalesOrder[]; dispatches: GrainDispatch[]; balances: GrainBalance[] }

type IamsState = {
  records: IamsRecord[]; audit: AuditEntry[]; alerts: DemoAlert[]; users: DemoUser[]; poultryEntries: PoultryEntry[]; transport: TransportState; grain: GrainState; currentUser: string; role: DemoRole; department: string; authenticated: boolean; dark: boolean; thresholds: { lowStock: number; mortality: number }; documents: IamsRecord[]
  setDepartment: (department: string) => void; login: (email: string, declaredRole: DemoRole, declaredDepartment?: string) => boolean; logout: () => void; toggleTheme: () => void; setTransport: (transport: TransportState) => void; setGrain: (grain: GrainState) => void; decideGrainAdjustment: (id: string, status: 'Approved' | 'Rejected', reason: string) => boolean; addPoultryEntry: (kind: PoultryEntry['kind'], data: PoultryEntry['data']) => string
  addRecord: (record: Omit<IamsRecord, 'id'|'createdAt'|'createdBy'|'createdRole'|'status'> & { status?: string }) => void
  decideRecord: (id: string, status: 'Approved'|'Rejected', reason: string) => void; removeRecord: (id: string) => void; addUser: (user: Omit<DemoUser,'id'>) => void; acknowledge: (id: string, resolution: string) => void; addAlert: (alert: Omit<DemoAlert,'id'|'at'|'acknowledged'>) => void; addAudit: (action: string, item: string, before?: string, after?: string) => void; updateThresholds: (thresholds: { lowStock: number; mortality: number }) => void
}

const stamp = () => new Date().toISOString()
const uid = () => Math.random().toString(36).slice(2, 10)
const grainDemo: GrainState = {
  suppliers: [{ id: 'SUP-01', name: 'TopHarvest Grain', location: 'Mutare', contact: 'procurement@topharvest.co.zw' }, { id: 'SUP-02', name: 'Marondera Growers Co-op', location: 'Marondera', contact: '+263 77 400 2211' }],
  buyers: [{ id: 'BUY-01', name: 'Harare Milling Company', location: 'Harare', contact: 'purchasing@hmc.co.zw' }, { id: 'BUY-02', name: 'Mashonaland Stockfeeds', location: 'Chinhoyi', contact: '+263 71 600 1311' }],
  commodities: [{ id: 'COM-01', name: 'Maize', grades: ['A', 'B', 'C'], maxMoisture: 14, maxForeignMatter: 2 }, { id: 'COM-02', name: 'Wheat', grades: ['Premium', 'Standard'], maxMoisture: 13.5, maxForeignMatter: 1.5 }, { id: 'COM-03', name: 'Soybean', grades: ['A', 'B'], maxMoisture: 12, maxForeignMatter: 2 }],
  storage: [{ id: 'ST-01', name: 'Harare Main Silo', type: 'Silo', capacityTonnes: 2500 }, { id: 'ST-02', name: 'Mutare Warehouse', type: 'Warehouse', capacityTonnes: 1200 }, { id: 'ST-03', name: 'Marondera Grain Silo', type: 'Silo', capacityTonnes: 1800 }],
  purchaseOrders: [{ id: 'GPO-01', reference: 'GPO-2026-014', supplierId: 'SUP-01', commodityId: 'COM-01', grade: 'A', quantityTonnes: 300, unitPrice: 220, origin: 'Mutare', storageId: 'ST-01', contractReference: 'GCT-2026-008', status: 'Part received', receivedTonnes: 120, createdAt: '2026-12-10T09:00:00.000Z' }],
  receipts: [{ id: 'GR-01', reference: 'GRN-2026-031', purchaseOrderId: 'GPO-01', lotId: 'LOT-01', grossTonnes: 126, tareTonnes: 6, netTonnes: 120, moisturePct: 12.8, foreignMatterPct: 1.1, infested: false, decision: 'Accept', discountPct: 0, createdAt: '2026-12-12T10:30:00.000Z' }],
  lots: [{ id: 'LOT-01', reference: 'LOT-MZ-26031', purchaseOrderId: 'GPO-01', supplierId: 'SUP-01', commodityId: 'COM-01', grade: 'A', origin: 'Mutare', storageId: 'ST-01', quantityTonnes: 120, costPerTonne: 220 }],
  movements: [{ id: 'MOV-01', reference: 'RCV-GRN-2026-031', kind: 'Receipt', lotId: 'LOT-01', quantityTonnes: 120, fromStorageId: '', toStorageId: 'ST-01', status: 'Recorded', reason: 'Accepted weighbridge receipt', createdAt: '2026-12-12T10:30:00.000Z', createdBy: 'Demo User', createdRole: 'Super Administrator' }],
  salesOrders: [{ id: 'SO-01', reference: 'SO-2026-022', buyerId: 'BUY-01', commodityId: 'COM-01', grade: 'A', quantityTonnes: 80, unitPrice: 295, status: 'Confirmed', dispatchedTonnes: 0, createdAt: '2026-12-15T08:00:00.000Z' }],
  dispatches: [],
  balances: [{ id: 'BAL-01', kind: 'Creditor', partyId: 'SUP-01', reference: 'GPO-2026-014 · GRN-2026-031', amount: 26400, paidAmount: 0, dueDate: '2027-01-11', createdAt: '2026-12-12T10:30:00.000Z' }],
}
const transportDemo: TransportState = {
  vehicles: [
    { id: 'VH-01', registration: 'AFZ 4821', type: 'Truck', model: 'Scania R450 · 2019', insuranceExpiry: '2027-02-14', licenceExpiry: '2027-06-30', permitExpiry: '2026-12-29', status: 'Available' },
    { id: 'VH-02', registration: 'AFZ 6183', type: 'Truck', model: 'Volvo FH · 2021', insuranceExpiry: '2027-08-03', licenceExpiry: '2027-04-12', permitExpiry: '2027-01-20', status: 'On trip' },
    { id: 'TR-01', registration: 'TR 9042', type: 'Trailer', model: 'Grain side tipper · 38 t', insuranceExpiry: '2027-02-14', licenceExpiry: '2027-06-30', permitExpiry: '2027-02-01', status: 'Available' },
    { id: 'TR-02', registration: 'TR 7710', type: 'Trailer', model: 'Flatbed · 32 t', insuranceExpiry: '2026-12-21', licenceExpiry: '2027-03-19', permitExpiry: '2027-01-18', status: 'On trip' },
  ],
  drivers: [
    { id: 'DR-01', name: 'Tendai Moyo', phone: '+263 77 218 4021', licenceClass: 'Class 2, CE', licenceExpiry: '2027-05-18' },
    { id: 'DR-02', name: 'Rudo Ncube', phone: '+263 78 603 1194', licenceClass: 'Class 2, CE', licenceExpiry: '2027-01-09' },
    { id: 'DR-03', name: 'Peter Dube', phone: '+263 71 992 6008', licenceClass: 'Class 2, C1', licenceExpiry: '2027-09-02' },
  ],
  trips: [
    { id: 'T-26017', reference: 'TRP-02617', driverId: 'DR-02', vehicleId: 'VH-02', trailerId: 'TR-02', purchaseOrder: 'GPO-2026-114', consignee: 'Lusaka Grain Millers', origin: 'Harare, Zimbabwe', destination: 'Lusaka, Zambia', route: 'Harare → Chirundu → Lusaka', plannedDistanceKm: 510, plannedTonnes: 30, plannedDeparture: '2026-12-17T06:00:00.000Z', plannedArrival: '2026-12-18T18:00:00.000Z', actualDistanceKm: 0, actualTonnes: 0, status: 'In transit', gps: { lat: -16.033, lon: 28.85, updatedAt: new Date(Date.now() - 7 * 60000).toISOString() }, customsStatus: 'Documents submitted' },
    { id: 'T-26018', reference: 'TRP-02618', driverId: 'DR-01', vehicleId: 'VH-01', trailerId: 'TR-01', purchaseOrder: 'GPO-2026-119', consignee: 'Bulawayo Milling Co.', origin: 'Marondera, Zimbabwe', destination: 'Bulawayo, Zimbabwe', route: 'Marondera → Harare → Bulawayo', plannedDistanceKm: 440, plannedTonnes: 28, actualDistanceKm: 0, actualTonnes: 0, plannedDeparture: '2026-12-18T05:30:00.000Z', plannedArrival: '2026-12-18T16:30:00.000Z', status: 'Planned', gps: { lat: -17.87, lon: 31.05, updatedAt: new Date(Date.now() - 31 * 60000).toISOString() }, customsStatus: 'Domestic route' },
  ],
  events: [
    { id: 'EV-01', tripId: 'T-26017', type: 'Trip departed', at: new Date(Date.now() - 3 * 3600000).toISOString(), reference: 'GATE-771', delayReason: '', fees: 0, evidence: '' },
    { id: 'EV-02', tripId: 'T-26017', type: 'Border queue', at: new Date(Date.now() - 3600000).toISOString(), reference: 'CHIR-88413', delayReason: 'High-volume southbound queue', fees: 0, evidence: '' },
  ],
  preDeparture: { 'T-26017': { 'Vehicle roadworthy inspection': true, 'Tyres, lights and brakes checked': true, 'Load secured and seal recorded': true, 'Fuel and emergency kit confirmed': false, 'Driver documents verified': true }, 'T-26018': {} },
  routeDocuments: { 'Zimbabwe → Zambia': { 'Commercial invoice': true, 'Packing list / weighbridge certificate': true, 'Export customs declaration': true, 'Certificate of origin': false, 'Transit bond / COMESA documents': false, 'Driver and vehicle permits': true, 'Insurance valid for Zambia': true, 'Phytosanitary certificate': false } },
  routeHistory: { 'T-26017': [{ lat: -17.83, lon: 31.05, at: new Date(Date.now() - 4 * 3600000).toISOString() }, { lat: -17.0, lon: 30.9, at: new Date(Date.now() - 2 * 3600000).toISOString() }, { lat: -16.033, lon: 28.85, at: new Date(Date.now() - 7 * 60000).toISOString() }] },
  geofences: [{ id: 'GF-01', name: 'Chirundu border post', lat: -16.033, lon: 28.85, radiusKm: 5 }, { id: 'GF-02', name: 'Harare depot', lat: -17.83, lon: 31.05, radiusKm: 8 }],
  expenses: [{ id: 'EX-01', tripId: 'T-26017', kind: 'Fuel', amount: 285, quantity: 420, unit: 'L', at: new Date(Date.now() - 4 * 3600000).toISOString(), note: 'Harare depot · diesel' }, { id: 'EX-02', tripId: 'T-26017', kind: 'Toll', amount: 24, quantity: 1, unit: 'receipt', at: new Date(Date.now() - 2 * 3600000).toISOString(), note: 'Highway toll' }],
  maintenance: [{ id: 'WO-26008', tripId: 'T-26018', kind: 'Work order', amount: 180, quantity: 0, unit: 'USD', at: new Date(Date.now() - 86400000).toISOString(), note: 'VH-01 · scheduled brake service · Open' }],
  incidents: [],
  deliveries: [],
}

export const useIamsStore = create<IamsState>()(persist((set, get) => ({
  records: [], audit: [], alerts: [], users: [], documents: [], poultryEntries: [], transport: transportDemo, grain: grainDemo, currentUser: 'Demo User', role: 'Super Administrator', department: 'Poultry', authenticated: false, dark: false, thresholds: { lowStock: 20, mortality: 5 },
  setDepartment: (department) => set({ department }), login: (email, declaredRole, declaredDepartment) => {
    const state = get()
    const normalizedEmail = email.trim().toLowerCase()
    const storedUser = state.users.find((user) => user.email.trim().toLowerCase() === normalizedEmail)
    const canonicalDepartment = (department: string) => department === 'Grain & Commodity Trading' ? 'Grain & Commodities' : department
    const profile = storedUser
      ? { role: storedUser.role, department: canonicalDepartment(storedUser.department) }
      : normalizedEmail === 'operator@iams.demo'
        ? { role: 'Super Administrator' as const, department: 'General' }
        : null
    const normalizedDepartment = declaredDepartment ? canonicalDepartment(declaredDepartment) : undefined
    const departmentRequired = !['Super Administrator', 'Auditor', 'Finance Officer'].includes(declaredRole)
    const matches = profile?.role === declaredRole && (!departmentRequired || profile.department === normalizedDepartment)
    if (!matches) {
      set((current) => ({ audit: [{ id: uid(), action: 'Sign-in role declaration mismatch', item: 'Sign-in attempt', actor: normalizedEmail || 'Unknown user', role: current.role, at: stamp(), after: `${declaredRole}${declaredDepartment ? ` · ${declaredDepartment}` : ''}` }, ...current.audit] }))
      return false
    }
    set({ authenticated: true, currentUser: normalizedEmail.split('@')[0] || 'Demo User', role: profile.role, department: profile.department })
    return true
  }, logout: () => set({ authenticated: false }), toggleTheme: () => set((s) => ({ dark: !s.dark })), setTransport: (transport) => set({ transport }), setGrain: (grain) => set({ grain }),
  decideGrainAdjustment: (id, status, reason) => {
    const state = get()
    const adjustment = state.grain.movements.find((movement) => movement.id === id && movement.kind === 'Adjustment' && movement.status === 'Pending approval')
    if (!adjustment || !reason.trim() || adjustment.createdBy === state.currentUser || adjustment.createdRole === state.role) return false
    const storage = state.grain.storage.find((place) => place.id === adjustment.fromStorageId)
    if (!storage) return false
    const stockAtStorage = (lotId?: string) => state.grain.movements.reduce((balance, movement) => {
      if (movement.status === 'Pending approval' || movement.status === 'Rejected' || (lotId && movement.lotId !== lotId)) return balance
      if (movement.kind === 'Receipt' && movement.toStorageId === storage.id) return balance + movement.quantityTonnes
      if ((movement.kind === 'Issue' || movement.kind === 'Loss') && movement.fromStorageId === storage.id) return balance - movement.quantityTonnes
      if (movement.kind === 'Transfer') return balance + (movement.toStorageId === storage.id ? movement.quantityTonnes : 0) - (movement.fromStorageId === storage.id ? movement.quantityTonnes : 0)
      if (movement.kind === 'Adjustment' && movement.status === 'Approved' && movement.fromStorageId === storage.id) return balance + movement.quantityTonnes
      return balance
    }, 0)
    if (stockAtStorage(adjustment.lotId) + adjustment.quantityTonnes < 0 || stockAtStorage() + adjustment.quantityTonnes > storage.capacityTonnes) return false
    const at = stamp()
    set((current) => ({ grain: { ...current.grain, movements: current.grain.movements.map((movement) => movement.id === id ? { ...movement, status, decidedBy: current.currentUser, reason: `${movement.reason} · ${reason.trim()}` } : movement) }, audit: [{ id: uid(), action: `Grain adjustment ${status.toLowerCase()}`, item: adjustment.reference, actor: current.currentUser, role: current.role, at, before: adjustment.status, after: `${status}: ${reason.trim()}` }, ...current.audit] }))
    return true
  },
  addAudit: (action, item, before, after) => set((s) => ({ audit: [{ id: uid(), action, item, actor: s.currentUser, role: s.role, at: stamp(), before, after }, ...s.audit] })),
  addPoultryEntry: (kind, data) => {
    const id = kind === 'batch' ? `BAT-${new Date().getFullYear()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}` : uid()
    const entry: PoultryEntry = { id, kind, createdAt: stamp(), data }
    const state = get()
    const title = kind === 'batch' ? `Batch ${id}` : String(data.name || data.batchId || data.product || data.vaccine || `${kind} entry`)
    const activity: IamsRecord = { id: uid(), module: 'Poultry', title, details: JSON.stringify(data), department: 'Poultry', status: 'Recorded', createdAt: stamp(), createdBy: state.currentUser, createdRole: state.role, amount: typeof data.quantity === 'number' ? data.quantity : undefined }
    set((s) => ({ poultryEntries: [entry, ...s.poultryEntries], records: [activity, ...s.records], audit: [{ id: uid(), action: 'Created poultry record', item: title, actor: s.currentUser, role: s.role, at: stamp(), after: JSON.stringify(data) }, ...s.audit] }))
    if (kind === 'feed' && data.action === 'Issue') {
      const ledger: IamsRecord = { id: uid(), module: 'Inventory', title: `Feed issue · ${data.product || 'feed'}`, details: `${data.quantity} ${data.unit || 'kg'} issued to ${data.batchId || data.house || 'poultry'}`, amount: -Number(data.quantity || 0), department: 'Poultry', status: 'Recorded', createdAt: stamp(), createdBy: state.currentUser, createdRole: state.role }
      set((s) => ({ records: [ledger, ...s.records] }))
    }
    if (kind === 'daily') {
      const batchId = String(data.batchId || '')
      const batch = get().poultryEntries.find((item) => item.kind === 'batch' && item.id === batchId)
      const deaths = get().poultryEntries.filter((item) => item.kind === 'daily' && item.data.batchId === batchId).reduce((sum, item) => sum + Number(item.data.mortality || 0) + Number(item.data.culls || 0), 0)
      const percent = batch && Number(batch.data.quantity) > 0 ? deaths / Number(batch.data.quantity) * 100 : 0
      const title = `Poultry mortality threshold exceeded · ${batchId || 'Batch'}`
      if (percent >= state.thresholds.mortality && !get().alerts.some((item) => item.title === title && !item.acknowledged)) get().addAlert({ title, detail: `${percent.toFixed(1)}% cumulative mortality and culls against batch placement.`, severity: 'critical', owner: state.currentUser })
    }
    if (kind === 'feed') {
      const feedEntries = get().poultryEntries.filter((item) => item.kind === 'feed' && item.data.product === data.product)
      const balance = feedEntries.reduce((sum, item) => sum + (item.data.action === 'Issue' ? -Number(item.data.quantity || 0) : Number(item.data.quantity || 0)), 0)
      const threshold = Number(data.threshold || feedEntries.find((item) => item.data.threshold)?.data.threshold || state.thresholds.lowStock)
      if (balance <= threshold) get().addAlert({ title: 'Low poultry feed stock', detail: `${data.product || 'Feed'} balance is ${balance} kg, at or below its ${threshold} kg reorder threshold.`, severity: 'warning', owner: state.currentUser })
    }
    if (kind === 'health' && data.nextDue && String(data.nextDue) <= new Date().toISOString().slice(0, 10)) get().addAlert({ title: `Vaccination due · ${data.batchId}`, detail: `${data.product || 'Scheduled vaccination'} was due ${data.nextDue}.`, severity: 'warning', owner: state.currentUser })
    return id
  },
  addRecord: (input) => {
    const state = get(); const record: IamsRecord = { ...input, id: uid(), status: input.status || 'Recorded', createdAt: stamp(), createdBy: state.currentUser, createdRole: state.role }
    set((s) => ({ records: [record, ...s.records], documents: record.fileName ? [record, ...s.documents] : s.documents, audit: [{ id: uid(), action: 'Created', item: record.title, actor: s.currentUser, role: s.role, at: stamp(), after: JSON.stringify(record) }, ...s.audit] }))
    if (record.module === 'Inventory' && record.amount !== undefined && record.amount < state.thresholds.lowStock) get().addAlert({ title: 'Low stock threshold reached', detail: `${record.title} quantity is below the configured threshold.`, severity: 'warning', owner: state.currentUser })
    if (record.module === 'Poultry' && /mortality/i.test(record.title) && Number(record.details) >= state.thresholds.mortality) get().addAlert({ title: 'Mortality threshold exceeded', detail: `Reported mortality: ${record.details}.`, severity: 'critical', owner: state.currentUser })
  },
  decideRecord: (id, status, reason) => { const state = get(); const item = state.records.find((r) => r.id === id); if (!item || item.createdBy === state.currentUser || item.createdRole === state.role) return; set((s) => ({ records: s.records.map((r) => r.id === id ? { ...r, status, reason } : r), audit: [{ id: uid(), action: status, item: item.title, actor: s.currentUser, role: s.role, at: stamp(), before: item.status, after: `${status}: ${reason}` }, ...s.audit] })) },
  removeRecord: (id) => { const item = get().records.find((r) => r.id === id); if (!item) return; set((s) => ({ records: s.records.filter((r) => r.id !== id), audit: [{ id: uid(), action: 'Deleted', item: item.title, actor: s.currentUser, role: s.role, at: stamp(), before: JSON.stringify(item) }, ...s.audit] })) },
  addUser: (user) => set((s) => ({ users: [{ ...user, id: uid() }, ...s.users], audit: [{ id: uid(), action: 'Created user', item: user.name, actor: s.currentUser, role: s.role, at: stamp(), after: JSON.stringify(user) }, ...s.audit] })),
  addAlert: (alert) => set((s) => ({ alerts: [{ ...alert, id: uid(), at: stamp(), acknowledged: false }, ...s.alerts] })),
  acknowledge: (id, resolution) => set((s) => ({ alerts: s.alerts.map((a) => a.id === id ? { ...a, acknowledged: true, resolution } : a), audit: [{ id: uid(), action: 'Acknowledged alert', item: s.alerts.find((a) => a.id === id)?.title || 'Alert', actor: s.currentUser, role: s.role, at: stamp(), after: resolution }, ...s.audit] })),
  updateThresholds: (thresholds) => { const old = JSON.stringify(get().thresholds); set((s) => ({ thresholds, audit: [{ id: uid(), action: 'Updated settings', item: 'Alert thresholds', actor: s.currentUser, role: s.role, at: stamp(), before: old, after: JSON.stringify(thresholds) }, ...s.audit] })) }
}), { name: 'iams-demo-state', storage: createJSONStorage(() => localStorage), partialize: (s) => ({ records: s.records, audit: s.audit, alerts: s.alerts, users: s.users, documents: s.documents, poultryEntries: s.poultryEntries, transport: s.transport, grain: s.grain, currentUser: s.currentUser, role: s.role, department: s.department, authenticated: s.authenticated, dark: s.dark, thresholds: s.thresholds }) as IamsState }))
