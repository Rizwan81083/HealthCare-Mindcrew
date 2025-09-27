import { Fragment } from 'react'
import { Menu, Transition } from '@headlessui/react'
import {
  Bars3Icon,
  BellIcon,
  UserCircleIcon,
  SunIcon,
  MoonIcon,
  ComputerDesktopIcon,
  Cog6ToothIcon,
  ArrowRightOnRectangleIcon,
  SparklesIcon
} from '@heroicons/react/24/outline'
import { useAuth } from '../contexts/AuthContext'
import { useTheme } from '../contexts/ThemeContext'
import clsx from 'clsx'

const Navbar = ({ onMenuClick, isScrolled }) => {
  const { user, logout } = useAuth()
  const { theme, currentTheme, toggleTheme } = useTheme()

  const themeIcons = {
    light: SunIcon,
    dark: MoonIcon,
    system: ComputerDesktopIcon
  }

  const ThemeIcon = themeIcons[theme]

  return (
    <header className={clsx(
      'fixed top-0 right-0 left-0 lg:left-80 z-40 transition-all duration-300',
      isScrolled 
        ? 'bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border-b border-neutral-200/60 dark:border-neutral-800/60 shadow-soft' 
        : 'bg-transparent'
    )}>
      <div className="flex h-20 items-center justify-between px-6 lg:px-8">
        {/* Mobile menu button */}
        <button
          type="button"
          className="btn-ghost p-3 lg:hidden"
          onClick={onMenuClick}
        >
          <span className="sr-only">Open sidebar</span>
          <Bars3Icon className="h-6 w-6" aria-hidden="true" />
        </button>

        {/* Mobile Logo */}
        <div className="flex items-center lg:hidden">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-ocean">
              <SparklesIcon className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-display font-bold text-gradient">
              HealthFlow
            </span>
          </div>
        </div>

        {/* Right side actions */}
        <div className="flex items-center gap-3">
          {/* Theme toggle */}
          <button
            type="button"
            className="btn-ghost p-3"
            onClick={toggleTheme}
            title={`Switch to ${theme === 'light' ? 'dark' : theme === 'dark' ? 'system' : 'light'} theme`}
          >
            <span className="sr-only">Toggle theme</span>
            <ThemeIcon className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* Notifications */}
          <button
            type="button"
            className="btn-ghost p-3 relative"
          >
            <span className="sr-only">View notifications</span>
            <BellIcon className="h-5 w-5" aria-hidden="true" />
            <span className="absolute -top-1 -right-1 h-3 w-3 bg-coral-500 rounded-full ring-2 ring-white dark:ring-neutral-900"></span>
          </button>

          {/* Profile dropdown */}
          <Menu as="div" className="relative">
            <Menu.Button className="flex items-center gap-3 p-2 rounded-2xl hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors">
              <span className="sr-only">Open user menu</span>
              {user?.profileImage ? (
                <img
                  className="h-10 w-10 rounded-2xl ring-2 ring-brand-100 dark:ring-brand-900"
                  src={user.profileImage}
                  alt=""
                />
              ) : (
                <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-brand-500 to-coral-500 flex items-center justify-center">
                  <UserCircleIcon className="h-6 w-6 text-white" />
                </div>
              )}
              <div className="hidden sm:block text-left">
                <div className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                  {user?.name}
                </div>
                <div className="text-xs text-neutral-500 dark:text-neutral-400">
                  {user?.email}
                </div>
              </div>
            </Menu.Button>

            <Transition
              as={Fragment}
              enter="transition ease-out duration-200"
              enterFrom="transform opacity-0 scale-95"
              enterTo="transform opacity-100 scale-100"
              leave="transition ease-in duration-150"
              leaveFrom="transform opacity-100 scale-100"
              leaveTo="transform opacity-0 scale-95"
            >
              <Menu.Items className="absolute right-0 z-10 mt-3 w-64 origin-top-right card p-2">
                <div className="px-4 py-3 border-b border-neutral-200 dark:border-neutral-700">
                  <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                    {user?.name}
                  </p>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400 truncate">
                    {user?.email}
                  </p>
                </div>
                
                <div className="py-2">
                  <Menu.Item>
                    {({ active }) => (
                      <a
                        href="/profile"
                        className={clsx(
                          'flex items-center gap-3 px-4 py-3 text-sm rounded-xl transition-colors',
                          active ? 'bg-neutral-100 dark:bg-neutral-800' : '',
                          'text-neutral-700 dark:text-neutral-300'
                        )}
                      >
                        <Cog6ToothIcon className="h-5 w-5" />
                        Profile Settings
                      </a>
                    )}
                  </Menu.Item>
                  
                  <Menu.Item>
                    {({ active }) => (
                      <button
                        onClick={logout}
                        className={clsx(
                          'flex w-full items-center gap-3 px-4 py-3 text-sm rounded-xl transition-colors',
                          active ? 'bg-neutral-100 dark:bg-neutral-800' : '',
                          'text-neutral-700 dark:text-neutral-300'
                        )}
                      >
                        <ArrowRightOnRectangleIcon className="h-5 w-5" />
                        Sign out
                      </button>
                    )}
                  </Menu.Item>
                </div>
              </Menu.Items>
            </Transition>
          </Menu>
        </div>
      </div>
    </header>
  )
}

export default Navbar