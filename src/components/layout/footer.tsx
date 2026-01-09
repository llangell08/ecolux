export function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-primary/5 border-t border-primary/10 py-8 text-center text-sm text-muted-foreground">
      <div className="container">
        <p>Copyright © {currentYear} ECOLUX TECHNOLOGY CO.,LTD. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}
