import logoEvaluacion from '@/images/logos/evaluacion.png'
import logoPozoInterior from '@/images/logos/pozo_interior.png'
import logoProposito from '@/images/logos/proposito.png'
import logoRejovot from '@/images/logos/rejovot.png'
import logoCalendario from '@/images/logos/calendario.png'
import logoDiamantes from '@/images/logos/diamantes.png'
import logoBitacora from '@/images/logos/bitacora.png'
const projects = [
  {
    name: 'Propósito Central',
    description:
      'Define tu misión espiritual y propósito personal, integrando tus valores, guematria y visión de vida.',
    link: { href: './metodo/mision', label: 'Ver detalles' },
    logo: logoProposito,
  },
  {
    name: 'Pozo Interior',
    description:
      'Registro de piedras removidas (malas midot), profundidad del pozo y evolución del trabajo interior.',
    link: { href: './metodo/pozo', label: 'Ver bitácora' },
    logo: logoPozoInterior,
  },
  {
    name: 'Calendario Hebreo Personal',
    description:
      'Trabajo mensual guiado por la energía del calendario hebreo, con midot y reflexiones por mes.',
    link: { href: './metodo/calendario', label: 'Calendario espiritual' },
    logo: logoCalendario,
  },
  {
    name: 'Bitácora Diaria / Semanal',
    description:
      'Tareas realizadas, agradecimientos diarios, obstáculos y trabajo emocional de la semana.',
    link: { href: './metodo/bitacora', label: 'Registrar jornada' },
    logo: logoBitacora,
  },
  {
    name: 'Ciclo de Evaluación',
    description:
      'Evaluación mensual y anual (Elul): pozos cavados, resultados obtenidos y aprendizajes clave.',
    link: { href: './metodo/evaluacion', label: 'Revisión de ciclo' },
    logo: logoEvaluacion,
  },
  {
    name: 'Mis Diamantes',
    description:
      'Registro de midot transformadas, logros espirituales y símbolos personales de crecimiento.',
    link: { href: './metodo/diamantes', label: 'Ver diamantes' },
    logo: logoDiamantes,
  },
    {
    name: 'Plan para el nuevo año',
    description:
      'Después de mirar el camino recorrido, es momento de abrir un nuevo ciclo. Este espacio es para sembrar intenciones, proyectar acciones y trazar un plan que honre tu propósito, tus midot y el tiempo sagrado que comienza.',
    link: { href: './metodo/plan', label: 'Nuevo plan' },
    logo: logoDiamantes,
  },
]

export default projects;