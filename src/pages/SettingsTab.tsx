import { useLanguage } from '@/context/LanguageContext';

export function SettingsTab() {
  const { t } = useLanguage();
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-display font-bold text-foreground">{t('Settings', 'პარამეტრები')}</h1>
      <p className="text-muted-foreground">{t('Site settings and configuration options will appear here.', 'საიტის პარამეტრები და კონფიგურაცია აქ გამოჩნდება.')}</p>
    </div>
  );
}