import { Button } from '@/components/ui/button';
import { useLanguage } from '../../context/LanguageContext';
import { Language } from '../../backend';

export default function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-1 border rounded-md p-1">
      <Button
        variant={language === Language.english ? 'default' : 'ghost'}
        size="sm"
        onClick={() => setLanguage(Language.english)}
        className="h-7 px-2 text-xs"
      >
        EN
      </Button>
      <Button
        variant={language === Language.urdu ? 'default' : 'ghost'}
        size="sm"
        onClick={() => setLanguage(Language.urdu)}
        className="h-7 px-2 text-xs"
      >
        UR
      </Button>
    </div>
  );
}
