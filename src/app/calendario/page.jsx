import MonthlyCalendar from '@/components/MonthlyCalendar'
import { SimpleLayout } from '@/components/SimpleLayout'

export default function CalendarioPage() {
  return (
    <SimpleLayout title="Calendario" intro="Este calendario interactivo te permite navegar mes a mes para ver la fecha en el calendario hebreo, festividades (Yom Tov), Rosh Jodesh, la parashá semanal y los horarios de las velas para Santiago de Chile.">
      <MonthlyCalendar />
    </SimpleLayout>
  )
}
