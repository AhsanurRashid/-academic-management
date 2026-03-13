"use client";

import { Menu } from 'lucide-react'
import { useSidebarStore } from '@/store/sidebar-store'

const NavButton = () => {
  const toggle = useSidebarStore((state) => state.toggle)

  return (
    <button
      onClick={toggle}
      className="cursor-pointer rounded-lg p-2 text-zinc-600 transition-colors hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-700"
    >
      <Menu size={20} />
    </button>
  )
}

export default NavButton
