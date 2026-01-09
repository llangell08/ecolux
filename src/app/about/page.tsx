import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function AboutPage() {
  return (
    <div className="container mx-auto py-12">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-4xl">Sobre ECOLUX SOLAR & LED</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-lg text-foreground/80">
          <p>
            En ECOLUX, estamos comprometidos con la vanguardia de la tecnología de iluminación. Desde nuestra fundación, nos hemos especializado en el diseño, desarrollo y fabricación de soluciones de iluminación LED y solar de alta calidad para aplicaciones industriales, comerciales y residenciales.
          </p>
          <p>
            Nuestra misión es ofrecer productos que no solo cumplan con los más altos estándares de eficiencia y durabilidad, sino que también contribuyan a un futuro más sostenible. Creemos en el poder de la innovación para transformar espacios y reducir el impacto ambiental, un lumen a la vez.
          </p>
          <p>
            Con un equipo de ingenieros expertos y un riguroso control de calidad, garantizamos que cada producto que sale de nuestras instalaciones es sinónimo de fiabilidad y rendimiento. Explore nuestro catálogo y descubra por qué ECOLUX es el socio de confianza para sus proyectos de iluminación.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
