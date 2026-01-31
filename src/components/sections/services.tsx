import { Megaphone, Calculator, Scale, Palette, ShoppingCart, ArrowRight } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import Link from 'next/link';

const services = [
  {
    icon: Megaphone,
    title: 'Pemasaran Digital',
    description: 'Jangkau lebih banyak pelanggan dengan strategi pemasaran online yang efektif.',
  },
  {
    icon: Calculator,
    title: 'Konsultasi Keuangan',
    description: 'Optimalkan manajemen keuangan bisnis Anda untuk pertumbuhan yang stabil.',
  },
  {
    icon: Scale,
    title: 'Bantuan Hukum',
    description: 'Dapatkan pendampingan hukum untuk memastikan bisnis Anda berjalan aman.',
  },
  {
    icon: Palette,
    title: 'Identitas Brand',
    description: 'Bangun citra merek yang kuat dan profesional di mata pelanggan.',
  },
  {
    icon: ShoppingCart,
    title: 'Setup E-commerce',
    description: 'Mulai berjualan online dengan toko yang modern dan mudah dikelola.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-28 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Layanan Komprehensif untuk Bisnis Anda</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Kami menawarkan berbagai layanan yang dirancang khusus untuk memenuhi kebutuhan unik UMKM di Indonesia.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="flex flex-col hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              <CardHeader>
                <div className="mb-4 bg-primary/10 text-primary p-3 rounded-lg w-fit">
                  <service.icon className="w-8 h-8" />
                </div>
                <CardTitle className="font-headline">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription>{service.description}</CardDescription>
              </CardContent>
              <div className="p-6 pt-0">
                <Link href="#" className="font-semibold text-primary inline-flex items-center group">
                  Pelajari lebih lanjut <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </Card>
          ))}
           <Card className="flex flex-col justify-center items-center bg-primary/5 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border-dashed">
            <CardHeader className="text-center items-center">
              <CardTitle className="font-headline">Dan Banyak Lagi!</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>Punya kebutuhan lain? Hubungi kami untuk solusi yang disesuaikan.</CardDescription>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
