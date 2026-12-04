import {
  IconTree, IconBuildingBank, IconToolsKitchen2, IconMountain, IconBuildingSkyscraper, IconMapPin,
  IconMap, IconStar, IconCake, IconBed, IconDots, IconPlane,
  IconBus, IconHome, IconCompass, IconTicket, IconShoppingBag, IconSparkles,
  IconHeart, IconGlassFull, IconBriefcase, IconSchool, IconStethoscope, IconVaccine,
  IconBallFootball, IconSwimming, IconUsersGroup, IconMovie, IconSwords,
} from '@tabler/icons-react'
import IconCoin from '../components/icons/IconCoin'

export const PLACE_CATS = [
  { id: 'naturaleza', label: 'Naturaleza', icon: IconTree },
  { id: 'cultura', label: 'Cultura / historia', icon: IconBuildingBank },
  { id: 'comida', label: 'Comida', icon: IconToolsKitchen2 },
  { id: 'aventura', label: 'Aventura', icon: IconMountain },
  { id: 'ciudad', label: 'Ciudad', icon: IconBuildingSkyscraper },
  { id: 'otro', label: 'Otro', icon: IconMapPin },
]

// Tipos de evento. `main: true` = se muestran siempre en el formulario;
// el resto aparece al tocar "Más tipos". El color ya no depende del tipo,
// sino de a quién pertenece el evento (ver EVENT_OWNERS).
export const EVENT_TYPES = [
  { id: 'actividad', label: 'Actividad', icon: IconMap, main: true },
  { id: 'fecha', label: 'Fecha importante', icon: IconStar, main: true },
  { id: 'cita', label: 'Cita / salida', icon: IconGlassFull, main: true },
  { id: 'comida', label: 'Comida', icon: IconToolsKitchen2, main: true },
  { id: 'cumpleanos', label: 'Cumpleaños', icon: IconCake, main: true },
  { id: 'natacion', label: 'Natación', icon: IconSwimming, main: true },
  { id: 'deporte', label: 'Deporte', icon: IconBallFootball, main: true },
  { id: 'aniversario', label: 'Aniversario', icon: IconHeart },
  { id: 'viaje', label: 'Viaje / vuelo', icon: IconPlane },
  { id: 'reserva', label: 'Reserva', icon: IconBed },
  { id: 'pago', label: 'Pago', icon: IconCoin },
  { id: 'trabajo', label: 'Trabajo', icon: IconBriefcase },
  { id: 'estudio', label: 'Estudio', icon: IconSchool },
  { id: 'salud', label: 'Salud', icon: IconStethoscope },
  { id: 'inyeccion', label: 'Inyección', icon: IconVaccine },
  { id: 'familia', label: 'Familia / amigos', icon: IconUsersGroup },
  { id: 'show', label: 'Show / entradas', icon: IconTicket },
  { id: 'cine', label: 'Cine', icon: IconMovie },
  { id: 'dota', label: 'Dota', icon: IconSwords },
  { id: 'otro', label: 'Otro', icon: IconDots },
]
export const EVENT_TYPE_MAP = Object.fromEntries(EVENT_TYPES.map(t => [t.id, t]))

// A quién pertenece un evento. El color de su ícono en el calendario sale de aquí.
// Los eventos antiguos (sin dueño) y los viajes/lugares se tratan como "Juntos".
export const EVENT_OWNERS = [
  { id: 'Andy', label: 'Andy', color: 'andy' },
  { id: 'Marjorie', label: 'Marjorie', color: 'marjorie' },
  { id: 'Juntos', label: 'Juntos', color: 'juntos' },
]
export function ownerColor(owner) {
  return (EVENT_OWNERS.find(o => o.id === owner) || EVENT_OWNERS[2]).color
}

export const REPEAT_OPTIONS = [
  { id: 'none', label: 'No se repite' },
  { id: 'weekly', label: 'Cada semana' },
  { id: 'monthly', label: 'Cada mes' },
  { id: 'yearly', label: 'Cada año' },
]
// Eventos antiguos guardaban `recurring: true` (= cada año)
export function eventRepeat(ev) {
  return ev.repeat || (ev.recurring ? 'yearly' : 'none')
}

export const EXPENSE_CATS = [
  { id: 'transporte', label: 'Transporte', icon: IconBus },
  { id: 'alojamiento', label: 'Alojamiento', icon: IconHome },
  { id: 'alimentacion', label: 'Alimentación', icon: IconToolsKitchen2 },
  { id: 'tours', label: 'Tours', icon: IconCompass },
  { id: 'entradas', label: 'Entradas', icon: IconTicket },
  { id: 'compras', label: 'Compras', icon: IconShoppingBag },
  { id: 'otros', label: 'Otros', icon: IconSparkles },
]

export const TRIP_STATUS_LABEL = {
  pendiente: 'Pendiente',
  en_curso: 'En curso',
  finalizado: 'Finalizado',
}

export function catInfo(list, id) {
  return list.find(c => c.id === id) || list[list.length - 1]
}
