import { getAllTools } from '@/lib/tools'
import { MediumLayout } from '@/components/MediumLayout'
import { Card } from '@/components/Card'
import Link from 'next/link'

function ToolCard({ tool }) {
  return (
    <Card as="li">
      <Card.Title as="h3">
        <Link href={`/herramientas/${tool.category}/${tool.slug}`}>
          {tool.title}
        </Link>
      </Card.Title>
      <Card.Description>{tool.description}</Card.Description>
    </Card>
  )
}

export const metadata = {
  title: 'Herramientas de Autoconocimiento',
  intro: 'Recursos para explorar quién eres, tu historia, tus emociones y tu propósito personal.',
}

export default async function ToolsByCategory() {
  const tools = await getAllTools()
  const filtradas = tools.filter((t) => t.category === 'autoconocimiento')

  return (
    <MediumLayout
      title="Autoconocimiento"
      intro="Estas herramientas están diseñadas para ayudarte a conocerte mejor: comprender tus midot, tus patrones, tus fortalezas y lo que estás llamado a transformar."
   >
    <div classname="max-w-2xl">  
      <ul role="list" className="space-y-16">
        {filtradas.map((tool) => (
          <ToolCard key={tool.slug} tool={tool} />
        ))}
      </ul>
      </div>
    </MediumLayout>
  )
}
