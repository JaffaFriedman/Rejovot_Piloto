import { Container } from '@/components/Container'
import Image from 'next/image'
export function ImageLayout({ title, intro, descripcion, imagen, children }) {
    return (
        <Container className="mt-16 sm:mt-32">
            <header className="max-w-2xl">
                <h1 className="text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100">
                    {title}
                </h1>
                <Image
                    src={imagen}
                    alt= {title}
                    width={350}
                    height={350}
                    className="rounded-2xl object-cover m-8"
                />
                <p className="mt-6 text-base text-zinc-600 dark:text-zinc-400">
                    {intro}
                </p>
                <p className="mt-6 text-base text-zinc-600 dark:text-zinc-400">
                    {descripcion}
                </p>
            </header>
            {children && <div className="mt-6 sm:mt-6">{children}</div>}
        </Container>
    )
}
