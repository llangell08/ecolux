'use client';

import { initializeFirebase } from '.';
import { FirebaseProvider } from './provider';

// this is a client-only provider that will initialize firebase on the client
// and render the firebase provider
// We will use this in the root layout
export function FirebaseClientProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  // we could pass a config from the server here
  const { app, auth, firestore } = initializeFirebase();
  return (
    <FirebaseProvider app={app} auth={auth} firestore={firestore}>
      {children}
    </FirebaseProvider>
  );
}
