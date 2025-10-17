import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ShieldCheck, TrendingUp, Handshake } from "lucide-react";

export default function AboutPage() {
    const aboutImage = PlaceHolderImages.find(img => img.id === 'img20');

    return (
        <div>
            <section className="relative h-[40vh] min-h-[300px] w-full bg-primary/20">
                {aboutImage && (
                    <Image
                        src={aboutImage.imageUrl}
                        alt="Lagos cityscape"
                        fill
                        className="object-cover"
                        data-ai-hint={aboutImage.imageHint}
                    />
                )}
                <div className="absolute inset-0 bg-black/50" />
                <div className="relative container mx-auto flex h-full flex-col items-center justify-center text-center text-white">
                    <h1 className="text-4xl md:text-5xl font-headline font-bold">About Lagos Rent Finder</h1>
                    <p className="mt-4 text-lg md:text-xl max-w-2xl">Rethinking the way Lagos finds a home.</p>
                </div>
            </section>

            <section className="py-16 md:py-24">
                <div className="container mx-auto">
                    <div className="max-w-3xl mx-auto text-center">
                         <h2 className="text-3xl font-headline font-bold text-primary">Our Mission</h2>
                         <p className="mt-4 text-lg leading-relaxed text-foreground/80">
                            Our mission is simple: to create a transparent, fair, and efficient rental market in Lagos. We believe that finding a home shouldn't be a stressful or exploitative process. That's why we've built a platform that directly connects tenants with landlords, eliminating the middlemen who inflate costs and complicate the journey.
                         </p>
                    </div>

                    <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
                        <div className="flex flex-col items-center">
                            <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary/20 mb-4">
                                <ShieldCheck className="h-8 w-8 text-primary" />
                            </div>
                            <h3 className="text-xl font-headline font-semibold">Zero Agent & Inspection Fees</h3>
                            <p className="mt-2 text-muted-foreground">
                                We've completely removed agent and inspection fees. The price you see is the price you pay, ensuring a transparent and honest rental experience from start to finish.
                            </p>
                        </div>
                        <div className="flex flex-col items-center">
                             <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary/20 mb-4">
                                <Handshake className="h-8 w-8 text-primary" />
                            </div>
                            <h3 className="text-xl font-headline font-semibold">Direct Landlord-Tenant Connection</h3>
                            <p className="mt-2 text-muted-foreground">
                                Our platform facilitates direct communication. No more miscommunication or delays. Get your questions answered and finalize your rental agreement directly with the property owner.
                            </p>
                        </div>
                        <div className="flex flex-col items-center">
                             <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary/20 mb-4">
                                <TrendingUp className="h-8 w-8 text-primary" />
                            </div>
                            <h3 className="text-xl font-headline font-semibold">A Fair Market for Everyone</h3>
                            <p className="mt-2 text-muted-foreground">
                                By creating a more efficient market, we aim to make renting in Lagos more affordable and accessible for tenants, while providing landlords with a reliable way to find trustworthy occupants.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
