import { brandLogoAlt, brandLogoUrl } from '../lib/branding';

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center" aria-label="Nexavision ana sayfa">
      {!compact && <img className="h-16 w-36 object-contain sm:h-20 sm:w-44" src={brandLogoUrl} alt={brandLogoAlt} />}
    </div>
  );
}

