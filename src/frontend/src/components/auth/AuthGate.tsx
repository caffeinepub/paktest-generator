import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';

export default function AuthGate() {
  const { login, loginStatus } = useInternetIdentity();
  const isLoggingIn = loginStatus === 'logging-in';

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl grid md:grid-cols-2 gap-8 items-center">
        <div className="order-2 md:order-1">
          <Card className="border-2">
            <CardHeader className="space-y-4">
              <div className="flex items-center gap-3">
                <img src="/assets/generated/paktest-logo.dim_512x512.png" alt="PakTest Generator" className="h-16 w-16" />
                <div>
                  <CardTitle className="text-3xl">PakTest Generator</CardTitle>
                  <CardDescription className="text-base mt-1">
                    Generate custom test papers for Pakistan's education boards
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-primary text-sm font-semibold">✓</span>
                  </div>
                  <div>
                    <p className="font-medium">Classes 9-12</p>
                    <p className="text-sm text-muted-foreground">All major Pakistan boards supported</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-primary text-sm font-semibold">✓</span>
                  </div>
                  <div>
                    <p className="font-medium">Board-Style Papers</p>
                    <p className="text-sm text-muted-foreground">MCQs, short & long questions, numericals</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-primary text-sm font-semibold">✓</span>
                  </div>
                  <div>
                    <p className="font-medium">Bilingual Support</p>
                    <p className="text-sm text-muted-foreground">English & Urdu content available</p>
                  </div>
                </div>
              </div>

              <Button onClick={login} disabled={isLoggingIn} size="lg" className="w-full">
                {isLoggingIn ? 'Signing in...' : 'Sign in to Get Started'}
              </Button>

              <p className="text-xs text-center text-muted-foreground">
                Secure authentication powered by Internet Identity
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="order-1 md:order-2">
          <img
            src="/assets/generated/paktest-hero.dim_1600x900.png"
            alt="Students preparing for exams"
            className="w-full h-auto rounded-lg shadow-2xl"
          />
        </div>
      </div>
    </div>
  );
}
