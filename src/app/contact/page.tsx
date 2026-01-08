import { ContactForm } from '@/components/contact-form';

export default function ContactPage() {
  return (
    <div className="container mx-auto py-12">
      <div className="max-w-2xl mx-auto text-center">
        <h1 className="text-4xl font-bold tracking-tight font-headline">Contáctanos</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          ¿Tienes alguna pregunta o necesitas una cotización? Completa el formulario y nuestro equipo se pondrá en contacto contigo a la brevedad.
        </p>
      </div>
      <div className="max-w-2xl mx-auto mt-12">
        <ContactForm />
      </div>
    </div>
  );
}
