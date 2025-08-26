import Image from 'next/image'
import Link from 'next/link'
import clsx from 'clsx'

import { Container } from '@/components/Container'
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  XIcon,
} from '@/components/SocialIcons'
import portraitImage from '@/images/home.png'

function SocialLink({ className, href, children, icon: Icon }) {
  return (
    <li className={clsx(className, 'flex')}>
      <Link
        href={href}
        className="group flex text-sm font-medium text-zinc-800 transition hover:text-teal-500 dark:text-zinc-200 dark:hover:text-teal-500"
      >
        <Icon className="h-6 w-6 flex-none fill-zinc-500 transition group-hover:fill-teal-500" />
        <span className="ml-4">{children}</span>
      </Link>
    </li>
  )
}


function MailIcon(props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fillRule="evenodd"
        d="M6 5a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H6Zm.245 2.187a.75.75 0 0 0-.99 1.126l6.25 5.5a.75.75 0 0 0 .99 0l6.25-5.5a.75.75 0 0 0-.99-1.126L12 12.251 6.245 7.187Z"
      />
    </svg>
  )
}

export const metadata = {
  title: 'Acerca de',
  description:
    'Rejovot es un camino de crecimiento personal y espiritual inspirado en el pozo que cavó Itzjak y que representa el momento en que, tras superar conflictos y obstáculos, se abre un espacio amplio donde la vida puede fluir con libertad. ',
}

export default function About() {
  return (
    <Container className="mt-16 sm:mt-32">
      <div className="grid grid-cols-1 gap-y-16 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-y-12">
        <div className="lg:pl-20">
          <div className="max-w-xs px-2.5 lg:max-w-none">
            <Image
              src={portraitImage}
              alt=""
              sizes="(min-width: 1024px) 32rem, 20rem"
              className="aspect-square rotate-3 rounded-2xl bg-zinc-100 object-cover dark:bg-zinc-800"
            />
          </div>
        </div>
        <div className="lg:order-first lg:row-span-2">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100">
            ¿Qué es Rejovot?
          </h1>

          <section className="mt-6">
            <h2 className="text-xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100">
              El origen del nombre
            </h2>
            <p className="mt-3">
              Rejovot es el nombre del tercer pozo que cavó Itzjak. A diferencia de los anteriores, marcados por conflicto, este pozo representó un espacio amplio y fértil donde la vida pudo fluir con libertad. Rejovot significa “amplitud”, y simboliza el momento en que, tras la constancia y la fe, se abre el alma y el mundo se ensancha.
            </p>
          </section>

          <section className="mt-6">
            <h2 className="text-xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100">
              El mensaje de Rejovot
            </h2>
            <p className="mt-3">
              Rejovot es más que una metáfora: es un modelo de trabajo espiritual. Aquí, cavar significa ir hacia adentro, reconocer nuestras sombras, limpiar el pozo interior. Construir es pulir nuestras midot, fortalecer el recipiente. Recibir es permitir que el agua viva —la luz, la sabiduría y el propósito— fluya desde dentro hacia el mundo.
            </p>
          </section>

          <section className="mt-6">
            <h2 className="text-xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100">
              Rejovot como camino
            </h2>
            <p className="mt-3">
              Este proyecto integra sabiduría espiritual, matemática, arte y calendario. Cada mes hebreo trae una energía única y nos invita a trabajar una parte distinta del alma. No hay fórmulas, ni pasos rígidos. Solo un mapa, una visión, y herramientas que puedes usar en tu propio viaje.
            </p>
            <p className="mt-3">
              Rejovot no es un curso, ni una receta. Es un espacio que respeta tu ritmo, tu silencio y tu profundidad. Una invitación a cavar con sentido y transformar tu vida desde adentro.
            </p>
          </section>

          <footer className="mt-6">
            <p><em>Rejovot — Cavar profundo, vivir con propósito.</em></p>
          </footer>

        </div>
      </div>
    </Container>
  )
}
