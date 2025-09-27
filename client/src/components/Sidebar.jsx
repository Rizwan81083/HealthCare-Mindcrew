import { Fragment } from 'react'
import { Dialog, Transition } from '@headlessui/react'
import { NavLink } from 'react-router-dom'
import {
  XMarkIcon,
  HomeIcon,
  DocumentTextIcon,
  PlusCircleIcon,
  LightBulbIcon,
  UserIcon,
  ChartBarIcon,
  SparklesIcon,
  HeartIcon
} from '@heroicons/react/24/outline'
import clsx from 'clsx'

const navigation = [
  { 
    name: 'Dashboard', 
    href: '/dashboard', 
    icon: HomeIcon,
    description: 'Overview & insights'
  },
  { 
    name: 'Log Symptoms', 
    href: '/symptoms/new', 
    icon: PlusCircleIcon,
    description: 'Record new symptoms',
    highlight: true
  },
  { 
    name: 'Symptom History', 
    href: '/symptoms', 
    icon: DocumentTextIcon,
    description: 'View past records'
  },
  { 
    name: 'AI Insights', 
    href: '/suggestions', 
    icon: LightBulbIcon,
    description: 'Health recommendations'
  },
  { 
    name: 'Profile', 
    href: '/profile', 
    icon: UserIcon,
    description: 'Settings & preferences'
  }
]

const quickActions = [
  { name: 'Quick Log', icon: PlusCircleIcon, action: 'log', color: 'coral' },
  { name: 'Analytics', icon: ChartBarIcon, action: 'analytics', color: 'brand' },
  { name: 'Emergency', icon: HeartIcon, action: 'emergency', color: 'error' }
]

const Sidebar = ({ isOpen, onClose, onOpenChat }) => {
  const SidebarContent = () => (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="flex h-20 shrink-0 items-center justify-between px-6 border-b border-neutral-200/60 dark:border-neutral-800/60">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-ocean shadow-brand">
            <SparklesIcon className="h-7 w-7 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-display font-bold text-gradient">
              HealthFlow
            </h1>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              Smart Health Tracking
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-6 py-8 space-y-2">
        <div className="space-y-1">
          {navigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.href}
              className={({ isActive }) =>
                clsx(
                  'group flex items-center gap-4 rounded-2xl px-4 py-4 text-sm font-medium transition-all duration-200',
                  isActive
                    ? item.highlight 
                      ? 'bg-gradient-sunset text-white shadow-coral'
                      : 'bg-gradient-ocean text-white shadow-brand'
                    : 'text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 hover:text-neutral-900 dark:hover:text-neutral-100'
                )
              }
              onClick={() => onClose?.()}
            >
              <item.icon
                className={clsx(
                  'h-6 w-6 shrink-0 transition-transform group-hover:scale-110',
                )}
                aria-hidden="true"
              />
              <div className="flex-1">
                <div className="font-semibold">{item.name}</div>
                <div className="text-xs opacity-75">{item.description}</div>
              </div>
            </NavLink>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="pt-8">
          <h3 className="px-4 text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider mb-4">
            Quick Actions
          </h3>
          <div className="grid grid-cols-3 gap-2">
            {quickActions.map((action) => (
              <button
                key={action.name}
                className={clsx(
                  'flex flex-col items-center gap-2 p-4 rounded-2xl transition-all duration-200 hover:scale-105 active:scale-95',
                  action.color === 'coral' && 'bg-coral-100 dark:bg-coral-900/30 text-coral-700 dark:text-coral-300 hover:bg-coral-200 dark:hover:bg-coral-900/50',
                  action.color === 'brand' && 'bg-brand-100 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300 hover:bg-brand-200 dark:hover:bg-brand-900/50',
                  action.color === 'error' && 'bg-error-100 dark:bg-error-900/30 text-error-700 dark:text-error-300 hover:bg-error-200 dark:hover:bg-error-900/50'
                )}
              >
                <action.icon className="h-5 w-5" />
                <span className="text-xs font-medium">{action.name}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Footer */}
      <div className="border-t border-neutral-200/60 dark:border-neutral-800/60 p-6">
        <div className="card-glass p-4 text-center">
          <SparklesIcon className="h-8 w-8 mx-auto text-brand-600 dark:text-brand-400 mb-2" />
          <h4 className="font-semibold text-sm text-neutral-900 dark:text-neutral-100 mb-1">
            AI Health Assistant
          </h4>
          <p className="text-xs text-neutral-600 dark:text-neutral-400 mb-3">
            Get personalized insights from your data
          </p>
          <button 
            onClick={() => {
              onOpenChat?.()
              onClose?.()
            }}
            className="btn-primary w-full text-xs py-2"
          >
            Ask AI
          </button>
        </div>
      </div>
    </div>
  )

  return (
    <>
      {/* Mobile sidebar */}
      <Transition.Root show={isOpen} as={Fragment}>
        <Dialog as="div" className="relative z-50 lg:hidden" onClose={onClose}>
          <Transition.Child
            as={Fragment}
            enter="transition-opacity ease-linear duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="transition-opacity ease-linear duration-300"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-neutral-900/80 backdrop-blur-sm" />
          </Transition.Child>

          <div className="fixed inset-0 flex">
            <Transition.Child
              as={Fragment}
              enter="transition ease-in-out duration-300 transform"
              enterFrom="-translate-x-full"
              enterTo="translate-x-0"
              leave="transition ease-in-out duration-300 transform"
              leaveFrom="translate-x-0"
              leaveTo="-translate-x-full"
            >
              <Dialog.Panel className="relative mr-16 flex w-full max-w-sm flex-1">
                <Transition.Child
                  as={Fragment}
                  enter="ease-in-out duration-300"
                  enterFrom="opacity-0"
                  enterTo="opacity-100"
                  leave="ease-in-out duration-300"
                  leaveFrom="opacity-100"
                  leaveTo="opacity-0"
                >
                  <div className="absolute left-full top-0 flex w-16 justify-center pt-5">
                    <button
                      type="button"
                      className="btn-ghost p-3 text-white"
                      onClick={onClose}
                    >
                      <span className="sr-only">Close sidebar</span>
                      <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                    </button>
                  </div>
                </Transition.Child>
                <div className="bg-white/95 dark:bg-neutral-900/95 backdrop-blur-xl w-full">
                  <SidebarContent />
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </Dialog>
      </Transition.Root>

      {/* Static sidebar for desktop */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-80 lg:flex-col">
        <div className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border-r border-neutral-200/60 dark:border-neutral-800/60">
          <SidebarContent />
        </div>
      </div>
    </>
  )
}

export default Sidebar