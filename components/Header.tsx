'use client'

import { NAV_ITEMS } from '@/constants/navItems'
import Link from 'next/link'
import React from 'react'
import SideNav from './SideNav'
import { BRAND_NAME } from '@/constants/brandInfo'
const Header = () => {
  return (
    <header className='fixed top-0 backdrop-blur bg-white/70 z-50 w-full'>
      <nav className='my-container flex justify-between items-center py-4'>
        <Link href="/" className='font-bold text-xl'>{BRAND_NAME}</Link>
        <ul className='flex gap-4 items-center'>
          {NAV_ITEMS.map((item) => (
            <li key={item.title} className='max-sm:hidden'>
              <Link href={item.href}>{item.title}</Link>
            </li>
          ))}
          <SideNav/>
        </ul>
      </nav>
    </header>
  )
}

export default Header