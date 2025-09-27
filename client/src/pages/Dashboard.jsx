import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useQuery } from 'react-query'
import {
  PlusIcon,
  HeartIcon,
  ChartBarIcon,
  ExclamationTriangleIcon,
  ClockIcon,
  SparklesIcon,
  ArrowTrendingUpIcon,
  CalendarIcon,
  UserGroupIcon
} from '@heroicons/react/24/outline'
import api from '../utils/api'
import { useAuth } from '../contexts/AuthContext'
import LoadingSpinner from '../components/LoadingSpinner'
import { formatDate, formatDuration, getSeverityColorClass, getUrgencyColorClass } from '../utils/formatters'

const Dashboard = () => {
  const { user } = useAuth()
  const [greeting, setGreeting] = useState('')

  useEffect(() => {
    const hour = new Date().getHours()
    if (hour < 12) setGreeting('Good morning')
    else if (hour < 18) setGreeting('Good afternoon')
    else setGreeting('Good evening')
  }, [])

  // Fetch recent symptoms
  const { data: symptomsData, isLoading: symptomsLoading } = useQuery(
    'recent-symptoms',
    () => api.get('/symptoms?limit=5&sort=-createdAt'),
    { staleTime: 5 * 60 * 1000 }
  )

  // Fetch symptom stats
  const { data: statsData, isLoading: statsLoading } = useQuery(
    'symptom-stats',
    () => api.get('/symptoms/stats'),
    { staleTime: 5 * 60 * 1000 }
  )

  // Fetch recent suggestions
  const { data: suggestionsData, isLoading: suggestionsLoading } = useQuery(
    'recent-suggestions',
    () => api.post('/suggestions/analyze', { includeAll: false }),
    { staleTime: 10 * 60 * 1000 }
  )

  const symptoms = symptomsData?.data?.data?.symptoms || []
  const stats = statsData?.data?.data || {}
  const suggestions = suggestionsData?.data?.data?.suggestions || []

  const quickStats = [
    {
      name: 'Total Symptoms',
      value: stats.stats?.totalSymptoms || 0,
      icon: HeartIcon,
      color: 'brand',
      trend: '+12%',
      description: 'Last 30 days'
    },
    {
      name: 'Active Issues',
      value: stats.stats?.activeSymptoms || 0,
      icon: ExclamationTriangleIcon,
      color: 'coral',
      trend: '-5%',
      description: 'Currently tracking'
    },
    {
      name: 'Resolved',
      value: stats.stats?.resolvedSymptoms || 0,
      icon: ChartBarIcon,
      color: 'success',
      trend: '+8%',
      description: 'This month'
    },
    {
      name: 'Health Score',
      value: '87',
      icon: SparklesIcon,
      color: 'sage',
      trend: '+3%',
      description: 'AI calculated'
    }
  ]

  const quickActions = [
    {
      name: 'Log Symptom',
      description: 'Record new symptoms',
      href: '/symptoms/new',
      icon: PlusIcon,
      color: 'coral'
    },
    {
      name: 'View History',
      description: 'Browse past records',
      href: '/symptoms',
      icon: ClockIcon,
      color: 'brand'
    },
    {
      name: 'AI Insights',
      description: 'Get recommendations',
      href: '/suggestions',
      icon: SparklesIcon,
      color: 'sage'
    },
    {
      name: 'Health Report',
      description: 'Generate summary',
      href: '/profile',
      icon: ChartBarIcon,
      color: 'success'
    }
  ]

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="relative overflow-hidden">
        <div className="card-glass">
          <div className="card-body py-12">
            <div className="relative z-10">
              <div className="flex items-start justify-between">
                <div>
                  <h1 className="text-3xl font-display font-bold text-neutral-900 dark:text-white mb-2">
                    {greeting}, {user?.name?.split(' ')[0]}! 👋
                  </h1>
                  <p className="text-lg text-neutral-600 dark:text-neutral-400 mb-6">
                    Let's check in on your health today. You're doing great!
                  </p>
                  <Link
                    to="/symptoms/new"
                    className="btn-coral group"
                  >
                    <PlusIcon className="h-5 w-5 group-hover:rotate-90 transition-transform" />
                    Log New Symptom
                  </Link>
                </div>
                <div className="hidden lg:block">
                  <div className="flex items-center gap-3 text-sm text-neutral-500 dark:text-neutral-400">
                    <CalendarIcon className="h-4 w-4" />
                    {formatDate(new Date(), 'EEEE, MMMM d')}
                  </div>
                </div>
              </div>
            </div>
            
            {/* Background decoration */}
            <div className="absolute top-0 right-0 -z-0 opacity-20">
              <div className="w-64 h-64 bg-gradient-sunset rounded-full blur-3xl animate-float" />
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {quickStats.map((stat, index) => (
          <div 
            key={stat.name} 
            className="card interactive animate-slide-up"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="card-body">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-2xl bg-${stat.color}-100 dark:bg-${stat.color}-900/30`}>
                  <stat.icon className={`h-6 w-6 text-${stat.color}-600 dark:text-${stat.color}-400`} />
                </div>
                <div className="flex items-center gap-1 text-xs">
                  <ArrowTrendingUpIcon className={`h-3 w-3 ${stat.trend.startsWith('+') ? 'text-success-600' : 'text-error-600'}`} />
                  <span className={stat.trend.startsWith('+') ? 'text-success-600' : 'text-error-600'}>
                    {stat.trend}
                  </span>
                </div>
              </div>
              
              <div className="text-3xl font-display font-bold text-neutral-900 dark:text-white mb-1">
                {statsLoading ? (
                  <div className="skeleton h-8 w-16" />
                ) : (
                  stat.value
                )}
              </div>
              
              <div className="text-sm font-semibold text-neutral-900 dark:text-white mb-1">
                {stat.name}
              </div>
              
              <div className="text-xs text-neutral-500 dark:text-neutral-400">
                {stat.description}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Symptoms */}
        <div className="card animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <div className="card-header">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold text-neutral-900 dark:text-white">
                Recent Symptoms
              </h3>
              <Link
                to="/symptoms"
                className="btn-ghost text-sm"
              >
                View all
              </Link>
            </div>
          </div>
          
          <div className="card-body">
            {symptomsLoading ? (
              <div className="space-y-4">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="skeleton h-12 w-12 rounded-2xl" />
                    <div className="flex-1 space-y-2">
                      <div className="skeleton h-4 w-3/4" />
                      <div className="skeleton h-3 w-1/2" />
                    </div>
                  </div>
                ))}
              </div>
            ) : symptoms.length > 0 ? (
              <div className="space-y-4">
                {symptoms.map((symptom) => (
                  <div key={symptom._id} className="flex items-center gap-4 p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors clickable">
                    <div className={`p-3 rounded-2xl ${getSeverityColorClass(symptom.severity)}`}>
                      <HeartIcon className="h-5 w-5" />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-neutral-900 dark:text-white mb-1">
                        {symptom.name}
                      </div>
                      <div className="text-sm text-neutral-500 dark:text-neutral-400">
                        Severity: {symptom.severity}/10 • {formatDuration(symptom.duration)}
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-sm text-neutral-500 dark:text-neutral-400">
                        {formatDate(symptom.createdAt, 'MMM d')}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <HeartIcon className="mx-auto h-12 w-12 text-neutral-400 mb-4" />
                <h4 className="text-lg font-semibold text-neutral-900 dark:text-white mb-2">
                  No symptoms logged yet
                </h4>
                <p className="text-neutral-500 dark:text-neutral-400 mb-6">
                  Start tracking your health by logging your first symptom.
                </p>
                <Link
                  to="/symptoms/new"
                  className="btn-primary"
                >
                  <PlusIcon className="h-4 w-4" />
                  Log First Symptom
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* AI Insights */}
        <div className="card animate-slide-up" style={{ animationDelay: '0.5s' }}>
          <div className="card-header">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold text-neutral-900 dark:text-white flex items-center gap-2">
                <SparklesIcon className="h-5 w-5 text-brand-600 dark:text-brand-400" />
                AI Health Insights
              </h3>
              <Link
                to="/suggestions"
                className="btn-ghost text-sm"
              >
                View all
              </Link>
            </div>
          </div>
          
          <div className="card-body">
            {suggestionsLoading ? (
              <div className="space-y-4">
                {[...Array(2)].map((_, i) => (
                  <div key={i} className="space-y-3">
                    <div className="skeleton h-4 w-full" />
                    <div className="skeleton h-3 w-3/4" />
                    <div className="skeleton h-3 w-1/2" />
                  </div>
                ))}
              </div>
            ) : suggestions.length > 0 ? (
              <div className="space-y-4">
                {suggestions.slice(0, 3).map((suggestion, index) => (
                  <div
                    key={index}
                    className={`p-4 rounded-2xl border-2 ${getUrgencyColorClass(suggestion.urgency)} transition-all hover:scale-[1.02]`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <h4 className="font-semibold text-neutral-900 dark:text-white">
                        {suggestion.action}
                      </h4>
                      <span className="badge-neutral text-xs">
                        {suggestion.confidence}% confidence
                      </span>
                    </div>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-3">
                      {suggestion.reasoning}
                    </p>
                    {suggestion.nextSteps && suggestion.nextSteps.length > 0 && (
                      <div className="space-y-1">
                        {suggestion.nextSteps.slice(0, 2).map((step, stepIndex) => (
                          <div key={stepIndex} className="flex items-start gap-2 text-xs text-neutral-500 dark:text-neutral-400">
                            <div className="w-1 h-1 rounded-full bg-current mt-2 flex-shrink-0" />
                            <span>{step}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <SparklesIcon className="mx-auto h-12 w-12 text-neutral-400 mb-4" />
                <h4 className="text-lg font-semibold text-neutral-900 dark:text-white mb-2">
                  No insights available
                </h4>
                <p className="text-neutral-500 dark:text-neutral-400">
                  Log some symptoms to get personalized health insights.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card animate-slide-up" style={{ animationDelay: '0.6s' }}>
        <div className="card-header">
          <h3 className="text-xl font-semibold text-neutral-900 dark:text-white">
            Quick Actions
          </h3>
        </div>
        
        <div className="card-body">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map((action, index) => (
              <Link
                key={action.name}
                to={action.href}
                className={`group flex flex-col items-center gap-4 p-6 rounded-2xl transition-all hover:scale-105 bg-${action.color}-50 dark:bg-${action.color}-900/20 hover:bg-${action.color}-100 dark:hover:bg-${action.color}-900/30`}
              >
                <div className={`p-4 rounded-2xl bg-${action.color}-100 dark:bg-${action.color}-900/40 group-hover:scale-110 transition-transform`}>
                  <action.icon className={`h-8 w-8 text-${action.color}-600 dark:text-${action.color}-400`} />
                </div>
                <div className="text-center">
                  <div className="font-semibold text-neutral-900 dark:text-white mb-1">
                    {action.name}
                  </div>
                  <div className="text-sm text-neutral-500 dark:text-neutral-400">
                    {action.description}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Health Tip */}
      <div className="card-glass animate-slide-up" style={{ animationDelay: '0.7s' }}>
        <div className="card-body py-8">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-2xl bg-sage-100 dark:bg-sage-900/30 flex-shrink-0">
              <UserGroupIcon className="h-6 w-6 text-sage-600 dark:text-sage-400" />
            </div>
            <div>
              <h4 className="font-semibold text-neutral-900 dark:text-white mb-2">
                💡 Daily Health Tip
              </h4>
              <p className="text-neutral-600 dark:text-neutral-400 mb-4">
                Remember to stay hydrated! Drinking adequate water helps your body function optimally and can reduce the severity of many symptoms.
              </p>
              <Link to="/suggestions" className="btn-ghost text-sm">
                More tips →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard