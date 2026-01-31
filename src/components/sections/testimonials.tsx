import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const testimonials = [
  {
    id: 'testimonial-client-1',
    name: 'Siti Aminah',
    business: 'Toko Roti Barokah',
    quote: 'Layanan pemasaran digital dari MitraJasa benar-benar mengubah bisnis saya. Penjualan online meningkat 200% dalam 3 bulan! Sangat direkomendasikan.',
    initial: 'SA',
  },
  {
    id: 'testimonial-client-2',
    name: 'Budi Santoso',
    business: 'Bengkel Maju Jaya',
    quote: 'Konsultasi keuangan mereka membuka mata saya. Sekarang cash flow bisnis jauh lebih sehat dan teratur. Terima kasih MitraJasa!',
    initial: 'BS',
  },
  {
    id: 'testimonial-client-3',
    name: 'Rina Hartati',
    business: 'Butik Elegan',
    quote: 'Proses pembuatan identitas brand sangat profesional. Logo dan desain baru kami terlihat modern dan sangat disukai pelanggan. Timnya sangat kooperatif.',
    initial: 'RH',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Apa Kata Klien Kami</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Kami bangga telah menjadi bagian dari perjalanan sukses banyak pengusaha.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => {
            const testimonialImage = PlaceHolderImages.find(img => img.id === testimonial.id);
            return (
              <Card key={testimonial.id} className="border-0 shadow-none bg-transparent">
                <CardContent className="p-6 bg-card rounded-lg shadow-sm">
                  <blockquote className="text-lg mb-6">"{testimonial.quote}"</blockquote>
                  <div className="flex items-center gap-4">
                    <Avatar>
                      {testimonialImage && (
                        <AvatarImage src={testimonialImage.imageUrl} alt={testimonial.name} data-ai-hint={testimonialImage.imageHint} />
                      )}
                      <AvatarFallback>{testimonial.initial}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.business}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
