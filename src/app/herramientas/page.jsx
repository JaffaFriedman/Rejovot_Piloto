import { getAllTools } from '@/lib/tools'
import { SimpleLayout } from '@/components/SimpleLayout'
import { Tool } from '@/components/Tool'
import { Section } from '@/components/Section'

const categorias = [
  {
    slug: 'autoconocimiento',
    title: 'Autoconocimiento',
    description: 'Herramientas de reflexión interna y evaluación de midot, diseñadas para profundizar en tus fortalezas, reconocer puntos ciegos y preparar el Jeshbon Hanefesh (especialmente en Elul).'
  },
  {
    slug: 'metodologia',
    title: 'Metodología y Registro',
    description: 'Sistemas y plantillas para llevar bitácoras, registrar avances de hábitos y agradecer logros, combinando flujos de trabajo claros con seguimiento de métricas en fichas y tablas.'
  },
  {
    slug: 'planificacion',
    title: 'Planificación',
    description: 'Instrumentos para definir objetivos SMART, estructurar planes de acción en Rosh Hashaná y calendarizar tareas diarias, semanales y anuales en un formato claro y visual.'
  },
]

function getTituloPorSlug(slug) {
  const cat = categorias.find(c => c.slug === slug)
  return cat.title
}

function getDescriptionPorSlug(slug) {
  const cat = categorias.find(c => c.slug === slug)
  return cat.description
}


function ToolCard({ tool }) {
  return (
    <Appearance
      href={`/herramientas/${tool.category}/${tool.slug}`}
      title={tool.title}
      description={tool.description}
      cta="Ver Herramienta"
    />
  )
}


function SpeakingSection({ children, ...props }) {
  return (
    <Section {...props}>
      <div className="space-y-16">{children}</div>
    </Section>
  )
}

function Appearance({ title, description, event, cta, href }) {
  return (
    <Tool as="article">
      <Tool.Title as="h3" href={href}>
        {title}
      </Tool.Title>
      <Tool.Description>{description}</Tool.Description>
      <Tool.Cta>{cta}</Tool.Cta>
    </Tool>
  )
}

export const metadata = {
  title: 'Herramientas',
  description:
    'Explora herramientas prácticas y reflexivas organizadas por categoría para acompañarte en tu trabajo interior.',
}

export default async function ToolsIndex() {
  const tools = await getAllTools()
  const herramientasPorCategoria = tools.reduce((acc, tool) => {
    acc[tool.category] = acc[tool.category] || []
    acc[tool.category].push(tool)
    return acc
  }, {})

  return (
    <SimpleLayout
      title="Herramientas: Con Qué Cavamos"
      intro="En esta sección encontrarás recursos para acompañar tu trabajo interior: plantillas, fichas, bitácoras y elementos visuales que puedes imprimir o copiar en tu propio cuaderno. No guardamos nada en este sitio. Todo lo que escribas es tuyo y debe quedar contigo. Creemos que el alma necesita un espacio íntimo y protegido para florecer, y por eso no pedimos registros ni datos personales. Aquí solo te entregamos los instrumentos: el trabajo lo haces tú."
    >
      <div className="space-y-20 max-w-2xl">
        {Object.entries(herramientasPorCategoria).map(([categoria, tools]) => (
          <SpeakingSection title={
            getTituloPorSlug(categoria)
          } key={categoria}>
            <p>{getDescriptionPorSlug(categoria)}</p>
            {tools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </SpeakingSection>
        ))}
      </div>
    </SimpleLayout>
  )
}
