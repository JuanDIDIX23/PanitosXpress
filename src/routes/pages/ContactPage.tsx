import { usePageMeta } from '@/shared/hooks';
import { ContactSection } from '@/features/contact';

export default function ContactPage() {
  usePageMeta({
    title: 'Contacto',
    description:
      'Contáctanos por WhatsApp, correo o redes sociales. El equipo de PANITOS XPRESS está listo para atenderte.',
  });

  return (
    <div className="pt-16">
      <ContactSection />
    </div>
  );
}
