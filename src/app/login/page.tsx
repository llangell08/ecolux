import { LoginForm } from "@/components/login-form";

export default function LoginPage() {
  return (
    <div className="container mx-auto flex min-h-[70vh] items-center justify-center py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold tracking-tight font-headline">Iniciar Sesión</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Accede al panel de administración.
          </p>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}
