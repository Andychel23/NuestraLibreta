import { useState } from 'react'
import { IconChevronDown, IconChevronUp, IconUser, IconUsers } from '@tabler/icons-react'
import { useApp } from '../state/AppState'
import { EVENT_TYPES, EVENT_OWNERS, REPEAT_OPTIONS, eventRepeat, ownerColor } from '../lib/constants'
import { todayStr } from '../lib/dates'
import './EventForm.css'

const MAIN_TYPES = EVENT_TYPES.filter(t => t.main)
const MORE_TYPES = EVENT_TYPES.filter(t => !t.main)

function defaultOwner(event, currentUser) {
  if (event) return event.owner || 'Juntos'
  return currentUser === 'Andy' || currentUser === 'Marjorie' ? currentUser : 'Juntos'
}

export default function EventForm({ event, date, onDone }) {
  const { events, trips, places, currentUser, toast } = useApp()
  const [title, setTitle] = useState(event?.title || '')
  const [owner, setOwner] = useState(() => defaultOwner(event, currentUser))
  const [type, setType] = useState(event?.type || 'actividad')
  const [showMore, setShowMore] = useState(() => !!event && !EVENT_TYPES.find(t => t.id === event.type)?.main)
  const [amount, setAmount] = useState(event?.amount ?? '')
  const [evDate, setEvDate] = useState(event?.date || date || todayStr())
  const [dateTo, setDateTo] = useState(event?.dateTo || '')
  const [allDay, setAllDay] = useState(event ? (event.allDay ?? !event.time) : false)
  const [time, setTime] = useState(event?.time || '')
  const [repeat, setRepeat] = useState(event ? eventRepeat(event) : 'none')
  const [tripId, setTripId] = useState(event?.tripId || '')
  const [placeId, setPlaceId] = useState(event?.placeId || '')
  const [notes, setNotes] = useState(event?.notes || '')
  const [saving, setSaving] = useState(false)

  async function handleSave() {
    if (!title.trim() || !evDate) { toast('Falta el título o la fecha.'); return }
    if (dateTo && dateTo < evDate) { toast('La fecha de fin no puede ser antes del inicio.'); return }
    const amt = type === 'pago' && amount !== '' ? Number(amount) : null
    if (amt !== null && (Number.isNaN(amt) || amt < 0)) { toast('Revisa el monto.'); return }
    setSaving(true)
    const data = {
      title: title.trim(), owner, type,
      date: evDate, dateTo: dateTo && dateTo !== evDate ? dateTo : null,
      allDay, time: allDay ? '' : time,
      repeat, recurring: repeat === 'yearly',
      amount: amt,
      tripId: tripId || null, placeId: placeId || null, notes: notes.trim(),
    }
    try {
      if (event) await events.update(event.id, data)
      else await events.add(data)
      toast('Evento guardado.')
      onDone()
    } catch { toast('No se pudo guardar. Intenta de nuevo.') }
    setSaving(false)
  }

  async function handleDelete() {
    if (!confirm(`¿Eliminar "${event.title}"?`)) return
    await events.remove(event.id)
    toast('Evento eliminado.')
    onDone()
  }

  const typeChip = (t) => {
    const Icon = t.icon
    return (
      <button key={t.id} type="button" className={type === t.id ? 'sel' : ''} onClick={() => setType(t.id)}>
        <Icon size={15} stroke={1.8} />{t.label}
      </button>
    )
  }

  return (
    <div className={`event-form owner-${ownerColor(owner)}`}>
      <label className="field-label">Título</label>
      <input type="text" placeholder="Ej. Reserva del hotel, vuelo, aniversario..." value={title} onChange={e => setTitle(e.target.value)} />

      <label className="field-label">¿De quién es?</label>
      <div className="owner-picker">
        {EVENT_OWNERS.map(o => {
          const Icon = o.id === 'Juntos' ? IconUsers : IconUser
          return (
            <button key={o.id} type="button" className={`owner-${o.color}${owner === o.id ? ' sel' : ''}`} onClick={() => setOwner(o.id)}>
              <Icon size={15} stroke={1.8} />{o.label}
            </button>
          )
        })}
      </div>

      <label className="field-label">Tipo de evento</label>
      <div className="chip-picker type-picker">
        {MAIN_TYPES.map(typeChip)}
        {showMore && MORE_TYPES.map(typeChip)}
        <button type="button" className="more-btn" onClick={() => setShowMore(s => !s)}>
          {showMore ? <>Menos tipos<IconChevronUp size={15} /></> : <>Más tipos<IconChevronDown size={15} /></>}
        </button>
      </div>

      {type === 'pago' && (
        <>
          <label className="field-label">Monto (S/)</label>
          <input type="number" inputMode="decimal" min="0" step="0.01" placeholder="0.00" value={amount} onChange={e => setAmount(e.target.value)} />
        </>
      )}

      <div className="two-col">
        <div>
          <label className="field-label">Fecha</label>
          <input type="date" value={evDate} onChange={e => setEvDate(e.target.value)} />
        </div>
        <div>
          <label className="field-label">Hasta (opcional)</label>
          <input type="date" value={dateTo} min={evDate} onChange={e => setDateTo(e.target.value)} />
        </div>
      </div>

      <div className="checkrow">
        <input type="checkbox" id="ev-allday" checked={allDay} onChange={e => setAllDay(e.target.checked)} />
        <label htmlFor="ev-allday">Todo el día</label>
      </div>

      {!allDay && (
        <>
          <label className="field-label">Hora</label>
          <input type="time" value={time} onChange={e => setTime(e.target.value)} />
        </>
      )}

      <label className="field-label">Se repite</label>
      <select value={repeat} onChange={e => setRepeat(e.target.value)}>
        {REPEAT_OPTIONS.map(r => <option key={r.id} value={r.id}>{r.label}</option>)}
      </select>

      <label className="field-label">Viaje asociado (opcional)</label>
      <select value={tripId} onChange={e => setTripId(e.target.value)}>
        <option value="">— Ninguno —</option>
        {trips.items.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
      </select>

      <label className="field-label">Lugar asociado (opcional)</label>
      <select value={placeId} onChange={e => setPlaceId(e.target.value)}>
        <option value="">— Ninguno —</option>
        {places.items.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
      </select>

      <label className="field-label">Notas</label>
      <textarea placeholder="Detalles, recordatorios..." value={notes} onChange={e => setNotes(e.target.value)} />

      <div className="btn-row" style={{ marginTop: 20 }}>
        <button className="btn btn-primary" onClick={handleSave} disabled={saving}>{event ? 'Guardar cambios' : 'Crear evento'}</button>
        {event && <button className="btn btn-danger" onClick={handleDelete} style={{ flex: '0 0 auto' }}>Eliminar</button>}
      </div>
    </div>
  )
}
