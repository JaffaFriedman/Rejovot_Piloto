import { SimpleLayout } from '@/components/SimpleLayout'

export const metadata = {
  title: 'You’re subscribed',
  description: 'Thanks for subscribing to my newsletter.',
}

export default function ThankYou() {
  return (
    <SimpleLayout
    title="¡Gracias por suscribirte!"
    intro="Te escribiré cada vez que publique un nuevo artículo, comparta algún proyecto o tenga algo significativo que creo que puede inspirarte en tu camino. Puedes darte de baja en cualquier momento, sin compromiso ni culpa."
    />
  )
}
