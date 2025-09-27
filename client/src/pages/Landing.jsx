import { Link } from 'react-router-dom'
import {
  HeartIcon,
  ShieldCheckIcon,
  ChartBarIcon,
  LightBulbIcon,
  ClockIcon,
  DevicePhoneMobileIcon,
  SparklesIcon,
  ArrowRightIcon,
  CheckIcon,
  StarIcon
} from '@heroicons/react/24/outline'

const features = [
  {
    name: 'Smart Symptom AI',
    description: 'Advanced AI analyzes your symptoms and provides intelligent health insights based on medical research.',
    icon: LightBulbIcon,
    color: 'brand',
  },
  {
    name: 'Real-time Analytics',
    description: 'Beautiful charts and trends that help you understand your health patterns over time.',
    icon: ChartBarIcon,
    color: 'coral',
  },
  {
    name: 'Privacy First',
    description: 'End-to-end encryption ensures your sensitive health data stays completely private and secure.',
    icon: ShieldCheckIcon,
    color: 'sage',
  },
  {
    name: 'Lightning Fast',
    description: 'Log symptoms in seconds with our intuitive interface and smart auto-completion.',
    icon: ClockIcon,
    color: 'success',
  },
  {
    name: 'Cross-Platform',
    description: 'Access your health data seamlessly across all your devices with automatic sync.',
    icon: DevicePhoneMobileIcon,
    color: 'warning',
  },
  {
    name: 'Personalized Care',
    description: 'Get tailored recommendations based on your unique health profile and history.',
    icon: HeartIcon,
    color: 'error',
  },
]

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'Chronic Pain Patient',
    content: 'HealthFlow helped me identify patterns in my symptoms that doctors missed for years. Life-changing!',
    rating: 5,
    avatar: '/api/placeholder/40/40'
  },
  {
    name: 'Dr. Michael Rodriguez',
    role: 'Family Physician',
    content: 'I recommend HealthFlow to all my patients. The data insights help me provide better care.',
    rating: 5,
    avatar: '/api/placeholder/40/40'
  },
  {
    name: 'Emma Thompson',
    role: 'Wellness Enthusiast',
    content: 'The AI insights are incredibly accurate. It\'s like having a health expert in your pocket.',
    rating: 5,
    avatar: '/api/placeholder/40/40'
  }
]

const stats = [
  { label: 'Active Users', value: '50K+' },
  { label: 'Symptoms Tracked', value: '2M+' },
  { label: 'AI Insights Generated', value: '500K+' },
  { label: 'Satisfaction Rate', value: '98%' }
]

const Landing = () => {
  return (
    <div className="bg-gradient-to-br from-neutral-50 via-white to-brand-50/30 dark:from-neutral-950 dark:via-neutral-900 dark:to-brand-950/50">
      {/* Navigation */}
      <header className="absolute inset-x-0 top-0 z-50">
        <nav className="flex items-center justify-between p-6 lg:px-8" aria-label="Global">
          <div className="flex lg:flex-1">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-ocean shadow-brand">
                <SparklesIcon className="h-7 w-7 text-white" />
              </div>
              <div>
                <span className="text-2xl font-display font-bold text-gradient">
                  HealthFlow
                </span>
                <div className="text-xs text-neutral-500 dark:text-neutral-400">
                  Smart Health Tracking
                </div>
              </div>
            </div>
          </div>
          <div className="flex lg:flex-1 lg:justify-end gap-4">
            <Link
              to="/login"
              className="btn-ghost text-sm font-semibold"
            >
              Sign in
            </Link>
            <Link
              to="/register"
              className="btn-primary text-sm"
            >
              Get Started Free
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative isolate px-6 pt-24 lg:px-8">
        {/* Background Elements */}
        <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80">
          <div
            className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-brand-400 to-coral-600 opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
            style={{
              clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
            }}
          />
        </div>

        <div className="mx-auto max-w-4xl py-32 sm:py-48 lg:py-56">
          <div className="text-center animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-100 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300 text-sm font-medium mb-8">
              <SparklesIcon className="h-4 w-4" />
              AI-Powered Health Intelligence
            </div>
            
            <h1 className="text-5xl font-display font-bold tracking-tight text-neutral-900 dark:text-white sm:text-7xl lg:text-8xl">
              Your Health,{' '}
              <span className="text-gradient block">Reimagined</span>
            </h1>
            
            <p className="mt-8 text-xl leading-8 text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
              Transform how you track and understand your health with AI-powered insights, 
              beautiful analytics, and personalized recommendations that actually work.
            </p>
            
            <div className="mt-12 flex items-center justify-center gap-6">
              <Link 
                to="/register" 
                className="btn-primary text-lg px-8 py-4 group"
              >
                Start Your Journey
                <ArrowRightIcon className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/login"
                className="btn-secondary text-lg px-8 py-4"
              >
                Sign In
              </Link>
            </div>

            {/* Social Proof */}
            <div className="mt-16 flex items-center justify-center gap-8 text-sm text-neutral-500 dark:text-neutral-400">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="h-8 w-8 rounded-full bg-gradient-to-br from-brand-400 to-coral-400 ring-2 ring-white dark:ring-neutral-900" />
                  ))}
                </div>
                <span>Trusted by 50,000+ users</span>
              </div>
              <div className="flex items-center gap-1">
                {[1,2,3,4,5].map(i => (
                  <StarIcon key={i} className="h-4 w-4 text-warning-500 fill-current" />
                ))}
                <span className="ml-1">4.9/5 rating</span>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]">
          <div
            className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-coral-400 to-brand-600 opacity-20 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]"
            style={{
              clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
            }}
          />
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 sm:py-32">
        <div className="container-fluid">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={stat.label} className="text-center animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="text-4xl lg:text-5xl font-display font-bold text-gradient mb-2">
                  {stat.value}
                </div>
                <div className="text-sm font-medium text-neutral-600 dark:text-neutral-400 uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 sm:py-32">
        <div className="container-fluid">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-base font-semibold leading-7 text-brand-600 dark:text-brand-400 mb-4">
              Everything you need
            </h2>
            <h3 className="text-4xl font-display font-bold tracking-tight text-neutral-900 dark:text-white sm:text-5xl mb-6">
              Health tracking that adapts to you
            </h3>
            <p className="text-xl leading-8 text-neutral-600 dark:text-neutral-400">
              Powerful features designed to give you complete control over your health journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={feature.name}
                className="card group hover:scale-105 transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="card-body">
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-${feature.color}-100 dark:bg-${feature.color}-900/30 mb-6 group-hover:scale-110 transition-transform`}>
                    <feature.icon className={`h-6 w-6 text-${feature.color}-600 dark:text-${feature.color}-400`} />
                  </div>
                  <h4 className="text-xl font-semibold text-neutral-900 dark:text-white mb-3">
                    {feature.name}
                  </h4>
                  <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 sm:py-32 bg-neutral-50/50 dark:bg-neutral-900/50">
        <div className="container-fluid">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl font-display font-bold tracking-tight text-neutral-900 dark:text-white sm:text-5xl mb-6">
              Loved by users worldwide
            </h2>
            <p className="text-xl leading-8 text-neutral-600 dark:text-neutral-400">
              Join thousands who have transformed their health journey with HealthFlow.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.name}
                className="card-glass animate-slide-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="card-body">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <StarIcon key={i} className="h-4 w-4 text-warning-500 fill-current" />
                    ))}
                  </div>
                  <blockquote className="text-neutral-700 dark:text-neutral-300 mb-6 italic">
                    "{testimonial.content}"
                  </blockquote>
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-gradient-to-br from-brand-400 to-coral-400" />
                    <div>
                      <div className="font-semibold text-neutral-900 dark:text-white">
                        {testimonial.name}
                      </div>
                      <div className="text-sm text-neutral-500 dark:text-neutral-400">
                        {testimonial.role}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 sm:py-32">
        <div className="container-tight">
          <div className="card-elevated text-center">
            <div className="card-body py-16">
              <SparklesIcon className="h-16 w-16 mx-auto text-brand-600 dark:text-brand-400 mb-8 animate-float" />
              <h2 className="text-4xl font-display font-bold tracking-tight text-neutral-900 dark:text-white sm:text-5xl mb-6">
                Ready to transform your health?
              </h2>
              <p className="text-xl text-neutral-600 dark:text-neutral-400 mb-12 max-w-2xl mx-auto">
                Join thousands of users who are taking control of their health with AI-powered insights.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  to="/register"
                  className="btn-primary text-lg px-8 py-4 w-full sm:w-auto group"
                >
                  Start Free Trial
                  <ArrowRightIcon className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/login"
                  className="btn-secondary text-lg px-8 py-4 w-full sm:w-auto"
                >
                  Sign In
                </Link>
              </div>
              <div className="flex items-center justify-center gap-4 mt-8 text-sm text-neutral-500 dark:text-neutral-400">
                <div className="flex items-center gap-2">
                  <CheckIcon className="h-4 w-4 text-success-600" />
                  Free 14-day trial
                </div>
                <div className="flex items-center gap-2">
                  <CheckIcon className="h-4 w-4 text-success-600" />
                  No credit card required
                </div>
                <div className="flex items-center gap-2">
                  <CheckIcon className="h-4 w-4 text-success-600" />
                  Cancel anytime
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-neutral-200/60 dark:border-neutral-800/60 bg-neutral-50/50 dark:bg-neutral-900/50">
        <div className="container-fluid py-16">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-ocean">
                <SparklesIcon className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-display font-bold text-gradient">
                HealthFlow
              </span>
            </div>
            <p className="text-neutral-500 dark:text-neutral-400">
              © 2024 HealthFlow. Transforming health, one insight at a time.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Landing