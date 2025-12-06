'use client'
import React, { useState } from 'react'
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from './ui/sheet'
import { NAV_ITEMS } from '@/constants/navItems'
import Link from 'next/link'
import { BlurFade } from './magicui/blur-fade'
import { VisuallyHidden } from '@radix-ui/react-visually-hidden'
import { Menu } from 'lucide-react'

const SideNav = () => {
 const [open, setOpen] = useState(false)
  return (
    <li className='sm:hidden'>
      <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger className="h-full flex justify-center items-center">
        <Menu size={32} />
      </SheetTrigger>

      <SheetContent className="flex items-center justify-center">
        <VisuallyHidden>
          <SheetTitle>Menu</SheetTitle>
        </VisuallyHidden>
        <ul className="space-y-4 divide-y text-2xl">
          {NAV_ITEMS.map((item, idx) => (
            <li key={item.title} className="sm:hidden text-center">
              <BlurFade delay={0.25 * idx}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)} // ✅ closes sheet on link click
                >
                  {item.title}
                </Link>
              </BlurFade>
            </li>
          ))}
        </ul>
      </SheetContent>
    </Sheet>
    </li>
  )
}

export default SideNav