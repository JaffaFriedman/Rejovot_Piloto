import { Card } from '@/components/Card'
import { MediumLayout } from '@/components/MediumLayout'
import { getAllArticles } from '@/lib/articles'
import { formatDate } from '@/lib/formatDate'

function Article({ article }) {
  return (
    <article className="md:grid md:grid-cols-4 md:items-baseline">
      <Card className="md:col-span-3">
        <Card.Title href={`/articles/${article.slug}`}>
          {article.title}
        </Card.Title>
        <Card.Eyebrow
          as="time"
          dateTime={article.date}
          className="md:hidden"
          decorate
        >
          {formatDate(article.date)}
        </Card.Eyebrow>
        <Card.Description>{article.description}</Card.Description>
        <Card.Cta>Leer articulo</Card.Cta>
      </Card>
      <Card.Eyebrow
        as="time"
        dateTime={article.date}
        className="mt-1 max-md:hidden"
      >
        {formatDate(article.date)}
      </Card.Eyebrow>
    </article>
  )
}

export const metadata = {
  title: 'Inspiración',
  description:
    'All of my long-form thoughts on programming, leadership, product design, and more, collected in chronological order.',
}

export default async function ArticlesIndex() {
  let articles = await getAllArticles()

  return (
    <MediumLayout
      title="Inspiración – Así Cavo mi Pozo"
      intro="Este espacio reúne escritos que nacen de mi propia búsqueda. Aquí comparto cómo he ido cavando mi pozo interior: enfrentando preguntas, transformando midot, tropezando y aprendiendo. No son enseñanzas definitivas, sino faros encendidos en el camino. Tal vez te iluminen a ti también, o al menos te hagan compañía mientras cavas el tuyo." 
      descripcion='Este pozo también contiene artículos que reflejan mi forma de ver el mundo. Y lo digo sin vergüenza: me he apoyado en la inteligencia artificial, que escribe y dibuja muchisimo mejor que yo. La uso como una herramienta, no para reemplazarme, sino para ayudarme a expresar lo que llevo dentro.'
    >
      <div className="md:border-l md:border-zinc-100 md:pl-6 md:dark:border-zinc-700/40 max-w-2xl">
        <div className="flex max-w-3xl flex-col space-y-16">
          {articles.map((article) => (
            <Article key={article.slug} article={article} />
          ))}
        </div>
      </div>
    </MediumLayout>
  )
}
