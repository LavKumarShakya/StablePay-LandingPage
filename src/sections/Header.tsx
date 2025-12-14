'use client'

import MenuIcon from '@/assets/icon-menu.svg'
import Button from '@/components/Button'
import { ThemeToggle } from '@/components/ThemeToggle'

export const Header = () => {
  return (
    <header className="py-4 sticky top-0 z-10 bg-white/95 dark:bg-black/80 backdrop-blur">
      <div className="absolute inset-0 backdrop-blur -z-10 md:hidden"></div>
      <div className="container">
        <div className="flex justify-between items-center md:border border-gray-300 dark:border-white/15 md:p-2.5 rounded-xl max-w-2xl mx-auto relative bg-white dark:bg-black/50 md:shadow-lg">
          <div className="absolute inset-0 backdrop-blur -z-10 hidden md:block"></div>
          <div className="">
            <div className="border border-gray-300 dark:border-white/15 h-10 w-10 rounded-lg inline-flex justify-center items-center bg-gradient-to-br from-orange-50 to-white dark:from-transparent dark:to-transparent shadow-sm">
              <img src="/favicon.ico" alt="StablePay Logo" className="h-8 w-8" />
            </div>
          </div>
          <div className="hidden md:block">
            <nav className="flex gap-8 text-sm font-medium">
              <a href="#features" className="text-gray-700 dark:text-white/70 hover:text-[#FF863B] dark:hover:text-white transition-colors">
                Features
              </a>
              <a href="#" className="text-gray-700 dark:text-white/70 hover:text-[#FF863B] dark:hover:text-white transition-colors">
                Developers Guide
              </a>
              <a href="#" className="text-gray-700 dark:text-white/70 hover:text-[#FF863B] dark:hover:text-white transition-colors">
                Integration Docs
              </a>
            </nav>
          </div>
          <div className="flex gap-4 items-center">
            <ThemeToggle />
            <Button>Try Now!</Button>
            <MenuIcon className="md:hidden text-gray-900 dark:text-white" />
          </div>
        </div>
      </div>
    </header>
  )
}
