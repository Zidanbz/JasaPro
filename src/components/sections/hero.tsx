import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-business-setting');

  return (
    <section className="w-full py-20 md:py-32 bg-card">
      <div className="container mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter font-headline">
            Tingkatkan Bisnis Anda Bersama <span className="text-primary">MitraJasa</span>
          </h1>
          <p className="max-w-xl mx-auto md:mx-0 text-lg text-muted-foreground">
            Kami menyediakan solusi lengkap untuk UMKM, mulai dari pemasaran digital hingga konsultasi keuangan, untuk membantu Anda mencapai kesuksesan.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Button asChild size="lg">
              <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-5 w-5" /> Konsultasi via WhatsApp
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="#services">
                Lihat Layanan Kami <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
        <div className="relative aspect-video rounded-xl overflow-hidden shadow-2xl">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              data-ai-hint={heroImage.imageHint}
              priority
            />
          )}
        </div>
      </div>
    </section>
  );
}
