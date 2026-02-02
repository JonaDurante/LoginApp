import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { LogIn, UserPlus, Eye, ArrowRight } from 'lucide-react';

export default function Home() {
  const { t } = useLanguage();

  const features = [
    {
      to: '/login',
      icon: LogIn,
      title: t('nav.login'),
      desc: t('common.language') === 'Idioma'
        ? 'Accede a tu cuenta'
        : 'Access your account',
    },
    {
      to: '/register',
      icon: UserPlus,
      title: t('nav.register'),
      desc: t('common.language') === 'Idioma'
        ? 'Crea una nueva cuenta'
        : 'Create new account',
    },
    {
      to: '/token',
      icon: Eye,
      title: t('nav.viewToken'),
      desc: t('common.language') === 'Idioma'
        ? 'Visualiza tu token'
        : 'View your token',
    },
  ];

  return (
    <div className="flex min-h-[calc(100vh-7rem)] items-center justify-center px-4">
      <div className="w-full max-w-4xl">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 tracking-tight">
            Login App
          </h1>
          <p className="text-muted text-lg">
            {t('common.language') === 'Idioma'
              ? 'Autenticación simple y segura'
              : 'Simple and secure authentication'}
          </p>
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Link
                key={feature.to}
                to={feature.to}
                className="group card rounded-lg p-6 hover:border-foreground/20 transition-all"
              >
                <Icon className="h-5 w-5 mb-3 text-foreground" />
                <h3 className="font-semibold mb-1 text-sm">{feature.title}</h3>
                <p className="text-xs text-muted mb-4">{feature.desc}</p>
                <div className="flex items-center gap-1.5 text-xs font-medium group-hover:gap-2 transition-all">
                  <span>{t('common.language') === 'Idioma' ? 'Ir' : 'Go'}</span>
                  <ArrowRight className="h-3 w-3" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
