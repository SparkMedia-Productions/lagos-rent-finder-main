import { Mail, Phone, MapPin } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { InquiryForm } from '@/components/InquiryForm';

export default function ContactPage() {
    return (
        <div>
            <section className="bg-primary/10 py-16">
                <div className="container mx-auto text-center">
                    <h1 className="text-4xl md:text-5xl font-headline font-bold">Contact Us</h1>
                    <p className="mt-4 text-lg text-muted-foreground">We're here to help. Reach out with any questions or concerns.</p>
                </div>
            </section>

            <section className="py-16 md:py-24">
                <div className="container mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
                    <div className="lg:col-span-1 space-y-8">
                        <Card>
                            <CardHeader className='flex-row items-center gap-4 space-y-0'>
                                <Mail className="h-8 w-8 text-primary" />
                                <CardTitle>Email Us</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground">For general inquiries, support, or feedback.</p>
                                <a href="mailto:contact@lagosrentfinder.com" className="font-semibold text-primary hover:underline">
                                    contact@lagosrentfinder.com
                                </a>
                            </CardContent>
                        </Card>
                        <Card>
                             <CardHeader className='flex-row items-center gap-4 space-y-0'>
                                <Phone className="h-8 w-8 text-primary" />
                                <CardTitle>Call Us</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground">Our lines are open Mon-Fri, 9am-5pm.</p>
                                <a href="tel:+2348000000000" className="font-semibold text-primary hover:underline">
                                    +234 800 000 0000
                                </a>
                            </CardContent>
                        </Card>
                         <Card>
                             <CardHeader className='flex-row items-center gap-4 space-y-0'>
                                <MapPin className="h-8 w-8 text-primary" />
                                <CardTitle>Our Office</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground">123 Tech Road, Yaba, Lagos, Nigeria</p>
                            </CardContent>
                        </Card>
                    </div>
                    <div className="lg:col-span-2">
                        <Card className="h-full">
                            <CardHeader>
                                <CardTitle className="text-2xl">Send us a Message</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <InquiryForm />
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>
        </div>
    );
}
