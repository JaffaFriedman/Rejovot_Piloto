import MonthlyActivities from '@/components/MonthlyActivities'
import { SimpleLayout } from '@/components/SimpleLayout'

export default function CalendarioPage() {
  return (
    <SimpleLayout title="Actividades del Mes" 
    intro="En esta sección encontrarás las actividades programadas para el mes actual.">
      <MonthlyActivities />
    </SimpleLayout>
  )
}
