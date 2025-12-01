import React from 'react';

interface LayoutWrapperProps {
  children: React.ReactNode;
}

/**
 * A wrapper component for the main layout of the application.
 * It includes the header, main content area, and footer.
 */
export const LayoutWrapper: React.FC<LayoutWrapperProps> = ({children}) => {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <main className="flex flex-grow flex-col items-center justify-center p-4 sm:p-6 md:p-8">
        <div className="mx-auto w-full max-w-4xl space-y-12">
          <header className="text-center">
            <h1 className="text-glow-primary font-headline text-4xl font-bold text-primary sm:text-5xl md:text-6xl">
              Adventure Weaver
            </h1>
          </header>
          {children}
        </div>
      </main>
      <footer className="w-full p-4 text-center">
        <p className="text-xs text-muted-foreground">Powered by Exa AI</p>
      </footer>
    </div>
  );
};
