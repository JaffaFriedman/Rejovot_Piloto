import Image from 'next/image'

import { Card } from '@/components/Card'
import { MediumLayout } from '@/components/MediumLayout'
import monthsData from './tablames.jsx'

import Link from 'next/link'

function LinkIcon(props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        d="M15.712 11.823a.75.75 0 1 0 1.06 1.06l-1.06-1.06Zm-4.95 1.768a.75.75 0 0 0 1.06-1.06l-1.06 1.06Zm-2.475-1.414a.75.75 0 1 0-1.06-1.06l1.06 1.06Zm4.95-1.768a.75.75 0 1 0-1.06 1.06l1.06-1.06Zm3.359.53-.884.884 1.06 1.06.885-.883-1.061-1.06Zm-4.95-2.12 1.414-1.415L12 6.344l-1.415 1.413 1.061 1.061Zm0 3.535a2.5 2.5 0 0 1 0-3.536l-1.06-1.06a4 4 0 0 0 0 5.656l1.06-1.06Zm4.95-4.95a2.5 2.5 0 0 1 0 3.535L17.656 12a4 4 0 0 0 0-5.657l-1.06 1.06Zm1.06-1.06a4 4 0 0 0-5.656 0l1.06 1.06a2.5 2.5 0 0 1 3.536 0l1.06-1.06Zm-7.07 7.07.176.177 1.06-1.06-.176-.177-1.06 1.06Zm-3.183-.353.884-.884-1.06-1.06-.884.883 1.06 1.06Zm4.95 2.121-1.414 1.414 1.06 1.06 1.415-1.413-1.06-1.061Zm0-3.536a2.5 2.5 0 0 1 0 3.536l1.06 1.06a4 4 0 0 0 0-5.656l-1.06 1.06Zm-4.95 4.95a2.5 2.5 0 0 1 0-3.535L6.344 12a4 4 0 0 0 0 5.656l1.06-1.06Zm-1.06 1.06a4 4 0 0 0 5.657 0l-1.061-1.06a2.5 2.5 0 0 1-3.535 0l-1.061 1.06Zm7.07-7.07-.176-.177-1.06 1.06.176.178 1.06-1.061Z"
        fill="currentColor"
      />
    </svg>
  )
}

export const metadata = {
  title: 'Trabajo Mensual',
  description: 'Registro de desarrollo espiritual y crecimiento interior.',
}

export default function Projects() {
  return (
    <MediumLayout
      title="Los meses del año"
      intro="Cada mes en el calendario hebreo tiene una energía particular, una fuerza espiritual que lo atraviesa."
      descripcion="Así como la naturaleza cambia con las estaciones, también nosotros somos llamados a cambiar, a afinar ciertas midot, a enfrentar desafíos específicos y a abrirnos a nuevas oportunidades. "
    >
      <div className="max-w-2xl">
        <Image
          src="/png/mes.png"
          alt="Los meses del año"
          width={400}
          height={700}
          className="aspect-video mb-6 rounded-2xl bg-gray-100 object-cover sm:aspect-2/3 lg:aspect-2/3"
        />
        <Card className="md:col-span-3">
          <Card.Link href='/herramientas/planificacion/plan-mes'></Card.Link>
          <Card.Cta>Revisa cómo elaborar el plan del mes</Card.Cta>
        </Card>
        <div className="overflow-x-auto mt-8 max-w-2xl">
          <table className="min-w-full bg-white border border-gray-200 dark:border-gray-800">
            <thead className="bg-gray-200 dark:gray-800  dark:border-gray-800">
              <tr>
                <th className="py-2 px-4 border-b border-gray-200 dark:bg-gray-800  dark:border-gray-800 text-left">Mes</th>
                <th className="py-2 px-4 border-b border-gray-200 dark:bg-gray-800  dark:border-gray-800 text-left">Letra Hebrea</th>
                <th className="py-2 px-4 border-b border-gray-200 dark:bg-gray-800  dark:border-gray-800 text-left">Signo Zodiacal</th>
                <th className="py-2 px-4 border-b border-gray-200 dark:bg-gray-800  dark:border-gray-800 text-left">Tribu</th>
                <th className="py-2 px-4 border-b border-gray-200 dark:bg-gray-800  dark:border-gray-800 text-left">Sentido</th>
                <th className="py-2 px-4 border-b border-gray-200 dark:bg-gray-800  dark:border-gray-800 text-left">Órgano Controlador</th>
              </tr>
            </thead>
            <tbody>
              {monthsData.map((row, idx) => (
                <tr key={row.mes} className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                  <td className="py-2 px-4 dark:bg-gray-800   border-b border-gray-200 dark:border-gray-800">
                    <Link className="text-base dark:bg-gray-800  font-semibold tracking-tight text-blue-800 dark:text-blue-300 dark:border-gray-800" href={`${row.link}`}>{row.mes}</Link></td>
                  <td className="py-2 px-4 dark:bg-gray-800  border-b border-gray-200 dark:border-gray-800">{row.letra}</td>
                  <td className="py-2 px-4 border-b dark:bg-gray-800   border-gray-200 dark:border-gray-800">{row.signo}</td>
                  <td className="py-2 px-4 border-b dark:bg-gray-800   border-gray-200 dark:border-gray-800">{row.tribu}</td>
                  <td className="py-2 px-4 border-b dark:bg-gray-800  border-gray-200 dark:border-gray-800">{row.sentido}</td>
                  <td className="py-2 px-4 border-b dark:bg-gray-800  border-gray-200 dark:border-gray-800">{row.organo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </MediumLayout >
  )
}
