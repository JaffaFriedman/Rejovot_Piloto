import Image from 'next/image'
import { Tool } from '@/components/Tool'
import { ImageLayout } from '@/components/ImageLayout'
import Link from 'next/link'


function Appearance({ title, description, description2, cta, href, imgref }) {
  return (
    <div className="mx-auto grid max-w-xl grid-cols-1 gap-y-20 gap-x-16 lg:max-w-none lg:grid-cols-2">
      <div className="flex flex-col gap-16 ">
        <Image
          src={imgref}
          alt={title}
          width={300}
          height={300}
          className="rounded-2xl object-cover m-4"
        />
      </div>
      <Tool as="article">

        <Tool.Title as="h2" href={href}>
          {title}
        </Tool.Title>
        <Tool.Description>{description}</Tool.Description>
        <Tool.Description2>{description2}</Tool.Description2>
        <Tool.Cta>{cta}</Tool.Cta>
      </Tool>
    </div>
  )
}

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
  title: 'Tiempo',
  description: 'Registro de desarrollo espiritual y crecimiento interior.',
  description2: '',

}

export default function Projects() {
  return (
    <ImageLayout
      title="Tiempo con propósito"
      intro="El calendario hebreo es mucho más que una lista de fechas y festividades: es un mapa espiritual diseñado para acompañar y potenciar tu crecimiento interior a lo largo del año. Cada mes y festividad tiene una energía particular y nos invita a trabajar distintas dimensiones de nuestro ser."
      imagen="/png/tiempo1.png"
    >
      <div className="max-w-2xl">
        <p className="mt-6 text-base text-zinc-600 dark:text-zinc-400">
          Este calendario no es lineal, sino **cíclico y evolutivo**. Como una espiral, cada año volvemos al mismo punto, pero con una conciencia diferente. La pregunta no es “¿qué tengo que hacer este mes?”, sino: **¿quién estoy llamado a ser en este momento?** ¿Qué aspecto de mí necesita ser trabajado, refinado, iluminado? El tiempo no solo marca el paso de los días; es una oportunidad para alinearnos con nuestro propósito y participar activamente en la creación de nuestra propia alma.
        </p>
        <p className="mt-6 text-base text-zinc-600 dark:text-zinc-400">
          Así como la naturaleza cambia con las estaciones, también nosotros somos llamados a cambiar, a afinar ciertas midot, a enfrentar desafíos específicos y a abrirnos a nuevas oportunidades.
          Cada año, Hashem renueva el mundo. Todo lo que va a pasar —las alegrías, los desafíos, las oportunidades— se decide en ese momento. No es algo lejano ni frío: es una invitación a conectarnos, a abrir el corazón y a vivir el año con propósito y conciencia.</p>

        <div className="mt-4 sm:mt-16">
          <Appearance
            href='./tiempo/festividades'
            imgref='/png/festividades2.png'
            title='Festividades del año'
            description='La importancia de trabajar las festividades radica en que estos momentos marcan pausas significativas en el ritmo cotidiano, invitando a la reflexión, la renovación espiritual y el fortalecimiento de la identidad colectiva. Las festividades ofrecen la oportunidad de reconectar con valores fundamentales, recordar historias ancestrales y transmitir enseñanzas que han dado forma a la comunidad a lo largo del tiempo. Al dedicar tiempo y atención consciente a estas celebraciones, se fomenta la introspección, el agradecimiento y la capacidad de encontrar sentido en la experiencia compartida.'
            description2='Además, trabajar las festividades permite transformar rutinas en experiencias significativas, creando espacios para el encuentro familiar y comunitario. Estas ocasiones fortalecen los lazos sociales, promueven la solidaridad y ofrecen un marco para la expresión de la alegría, la generosidad y la esperanza. Al integrar el trabajo espiritual y emocional durante las festividades, no solo se honra la tradición, sino que también se potencia el crecimiento personal y colectivo, renovando el compromiso con los valores y el propósito que inspiran la vida cotidiana.'
            cta="Ver Festividades"
          />
        </div>
        <div className="mt-4 sm:mt-16">
          <Appearance
            href='./tiempo/meses'
            imgref='/png/meses2.png'
            title='Meses del año'
            description='Trabajar con la energía de los meses permite alinear la vida personal y espiritual con los ciclos naturales y simbólicos que cada mes representa. Cada mes en la tradición judía, por ejemplo, posee una energía única, asociada a eventos históricos, cualidades espirituales y oportunidades de crecimiento específicas. Al conectar conscientemente con estas energías, se facilita la introspección, la renovación y la adaptación a los desafíos y oportunidades que surgen en cada etapa del año, promoviendo así una vida más equilibrada y significativa.'
            description2='Además, este trabajo mensual fomenta la capacidad de anticipar y prepararse para los cambios, tanto internos como externos, que acompañan el paso del tiempo. Al dedicar atención a la energía particular de cada mes, se cultiva una mayor conciencia del presente y se fortalece el compromiso con el desarrollo personal y comunitario. Esta práctica transforma la rutina en un viaje cíclico de aprendizaje y renovación, donde cada mes se convierte en una oportunidad para profundizar en valores, metas y propósitos.'
            cta="Ver Meses del año"
          />
        </div>
        <div className="mt-4 sm:mt-16">
          <Appearance
            href='./tiempo/parashot'
            imgref='/png/parasha1.png'
            title='Parashot'
            description='Trabajar con la energía de la parashá semanal significa aprovechar el mensaje y las lecciones específicas que esta porción ofrece. Cada parashá contiene historias, leyes y enseñanzas que invitan a la introspección, el crecimiento personal y la transformación espiritual. Al enfocar la semana en el estudio y la aplicación de estos temas, se crea un espacio para la reflexión consciente y la conexión con la sabiduría ancestral, adaptándola a los desafíos y oportunidades actuales.'
            description2='La importancia de este trabajo radica en que las parashot marcan tiempos sagrados de dedicación intelectual y espiritual, diferenciando la rutina diaria de momentos de aprendizaje y elevación. Al alinear nuestras acciones y pensamientos con la energía de la parashá, no solo honramos la tradición, sino que también potenciamos nuestro desarrollo personal y comunitario, transformando la semana en una oportunidad de renovación y sentido.'
            cta="Ver parashot"
          />
        </div>
        <div className="mt-4 sm:mt-16">
          <Appearance
            href='./tiempo/semana'
            imgref='/png/semana.png'
            title='Dias de la semana'
            description='Cada día de la semana posee una energía y un simbolismo particular que, al ser reconocidos y trabajados conscientemente, permiten vivir con mayor armonía y propósito. Dedicar atención a la cualidad de cada día ayuda a transformar la rutina en una experiencia de crecimiento continuo, ya que cada jornada ofrece una oportunidad única para desarrollar virtudes específicas, enfrentar desafíos y fortalecer la conexión con uno mismo y con los demás. Esta práctica potencia el equilibrio emocional, la productividad y el bienestar espiritual, integrando el trabajo interior en la vida cotidiana.'
            description2='Trabajar con la energía de cada día también facilita la organización de actividades y metas personales, alineando acciones concretas con el flujo natural del tiempo. Por ejemplo, aprovechar la vitalidad del domingo para iniciar proyectos, la introspección del lunes para el autocuidado, o la disciplina del sábado para el descanso y la reflexión. Así, cada día se convierte en un espacio para cultivar cualidades como la creatividad, la comunicación, el amor, la gratitud o la sabiduría, permitiendo que la semana sea un ciclo de renovación y aprendizaje constante.'
            cta="Ver días de la semana"
          />
        </div>
        <div className="mt-4 sm:mt-16">
          <Appearance
            href='./tiempo/horas'
            imgref='/png/horas.png'
            title='Horas del día'
            description='Cada hora del día posee una energía y una cualidad espiritual particular que puede influir en nuestras acciones, pensamientos y emociones. En la tradición cabalística y en otras corrientes espirituales, se considera que las horas no son solo divisiones técnicas del tiempo, sino puertas que se abren a diferentes influencias cósmicas y oportunidades de conexión. Las primeras horas de la mañana, por ejemplo, se asocian con la pureza y la receptividad espiritual, siendo ideales para la oración, la meditación y el estudio, mientras que otras horas pueden estar vinculadas a la acción, la introspección o el descanso, según su posición en el ciclo diario.'
            description2='Prestar atención a la energía de cada hora permite alinear mejor nuestras actividades y aprovechar el momento óptimo para cada tarea, tanto en el plano material como en el espiritual. Esta conciencia transforma la rutina diaria en un viaje de autoconocimiento y crecimiento, donde cada momento puede ser una oportunidad de renovación, introspección o acción consciente. Así, vivir en sintonía con las horas del día ayuda a integrar el trabajo interior en la vida cotidiana y a conectar cada acción con un propósito más profundo.'
            cta="Ver horas del día"
          />
        </div>
      </div >
    </ImageLayout >

  )
}
