import { Badge } from '@/components/ui/badge';
import { useGetCallerUserProfile } from '../../hooks/useCurrentUserProfile';
import { Crown, Building2 } from 'lucide-react';

export default function PlanBadge() {
  const { data: userProfile } = useGetCallerUserProfile();

  if (!userProfile?.planType || userProfile.planType === 'free') {
    return null;
  }

  return (
    <Badge variant="secondary" className="gap-1.5 hidden sm:flex">
      {userProfile.planType === 'premium' && <Crown className="h-3 w-3" />}
      {userProfile.planType === 'school' && <Building2 className="h-3 w-3" />}
      <span className="capitalize">{userProfile.planType}</span>
    </Badge>
  );
}
