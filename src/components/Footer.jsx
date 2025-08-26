import Link from 'next/link'
import {
  Dropdown,
  DropdownButton,
  DropdownItem,
  DropdownMenu,
} from "@/components/dropdown";
import { ContainerInner, ContainerOuter } from '@/components/Container'

function NavLink({ href, children }) {
  return (
    <Link
      href={href}
      className="transition hover:text-teal-500 dark:hover:text-teal-400"
    >
      {children}
    </Link>
  )
}

export function Footer() {
  return (
    <footer className="mt-32 flex-none">
      <ContainerOuter>
        <div className="border-t border-zinc-100 pt-10 pb-16 dark:border-zinc-700/40">
          <ContainerInner>
            <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
              <div className="flex flex-wrap justify-center gap-x-6 gap-y-1 text-sm font-medium text-zinc-800 dark:text-zinc-200">
                <NavLink href="/about">Propósito</NavLink>
                <NavLink href="/articles">Inspiración</NavLink>
                <NavLink href="/metodo">Método</NavLink>
                <NavLink href="/tiempo">Tiempo</NavLink>
                <NavLink href="/herramientas">Herramientas</NavLink>
                        <Dropdown>
                          <DropdownButton className="inline-flex items-center gap-x-2 focus:not-data-focus:outline-none">
                          Kehilati
                          </DropdownButton>
                          <DropdownMenu anchor="bottom end">
                            <DropdownItem href="/calendario">Calendario</DropdownItem>
                            <DropdownItem href="#">Actividades</DropdownItem>
                          </DropdownMenu>
                        </Dropdown>
              </div>
              <p className="text-sm text-zinc-400 dark:text-zinc-500">
                &copy; {new Date().getFullYear()} Alquimia TI. All rights
                reserved.
              </p>
            </div>
          </ContainerInner>
        </div>
      </ContainerOuter>
    </footer>
  )
}
