import { ReactNode } from 'react';
import { useInternetIdentity } from '@/hooks/useInternetIdentity';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, Loader2 } from 'lucide-react';
import LoginButton from './LoginButton';

interface RequireV0AuthProps {
  children: ReactNode;
}

export default function RequireV0Auth({ children }: RequireV0AuthProps) {
  const { identity, isInitializing } = useInternetIdentity();

  if (isInitializing) {
    return (
      <div className="container py-12">
        <div className="max-w-md mx-auto">
          <Card>
            <CardContent className="pt-12 pb-12">
              <div className="flex flex-col items-center justify-center space-y-4">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
                <p className="text-muted-foreground">Loading authentication...</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (!identity) {
    return (
      <div className="container py-12">
        <div className="max-w-md mx-auto">
          <Card>
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 p-4 rounded-full bg-primary/10 w-fit">
                <Shield className="h-12 w-12 text-primary" />
              </div>
              <CardTitle className="text-2xl">Authentication Required</CardTitle>
              <CardDescription>
                Please sign in with Internet Identity to access the System UI
              </CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center pb-8">
              <LoginButton />
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
