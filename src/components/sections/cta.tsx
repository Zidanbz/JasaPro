import { Button } from '@/components/ui/button';
import { MessageCircle } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-20 md:py-28 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="bg-primary text-primary-foreground rounded-lg p-10 md:p-16 flex flex-col items-center text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Siap Mengembangkan Bisnis Anda?</h2>
          <p className="mt-4 max-w-2xl text-lg text-primary-foreground/80">
            Jangan tunda kesuksesan Anda. Hubungi kami sekarang untuk konsultasi gratis dan temukan bagaimana kami dapat membantu bisnis Anda tumbuh pesat.
          </p>
          <Button asChild size="lg" variant="secondary" className="mt-8">
            <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-2 h-5 w-5" /> Hubungi Kami di WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
