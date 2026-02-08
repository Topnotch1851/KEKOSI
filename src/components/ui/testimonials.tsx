"use client";

import { useEffect, useState } from "react";
import { Carousel, CarouselApi, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { User } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const kekosiTestimonials = [
    {
        quote: "Kekosi transformed our operational efficiency by 45% within just 6 months.",
        author: "Amara Okonkwo",
        title: "CEO, TechNova Africa",
        avatar: "AO"
    },
    {
        quote: "The bespoke consultancy solutions from Kekosi helped us scale seamlessly.",
        author: "Chinedu Okafor",
        title: "CFO, Global Logistics Ltd",
        avatar: "CO"
    },
    {
        quote: "Kekosi's financial guidance cut our costs by 30% while increasing revenue.",
        author: "Fatima Abdullah",
        title: "Operations Director, Sahara Innovations",
        avatar: "FA"
    },
    {
        quote: "Their innovative problem-solving approach helped us enter new markets confidently.",
        author: "Musa Kamara",
        title: "VP Expansion, West African Trade Co",
        avatar: "MK"
    },
    {
        quote: "Kekosi's strategic insights transformed our business model completely.",
        author: "Zainab El-Mansour",
        title: "Founder, North African Ventures",
        avatar: "ZE"
    }
];

function Testimonials() {
    const [api, setApi] = useState<CarouselApi>();
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        if (!api) {
            return;
        }

        setTimeout(() => {
            if (api.selectedScrollSnap() + 1 === api.scrollSnapList().length) {
                setCurrent(0);
                api.scrollTo(0);
            } else {
                api.scrollNext();
                setCurrent(current + 1);
            }
        }, 4000);
    }, [api, current]);

    return (
        <div className="w-full py-6">
            <div className="flex flex-col gap-6">
                <h2 className="text-3xl md:text-5xl tracking-tighter lg:max-w-xl font-regular text-left">
                    Trusted by businesses across Africa and beyond
                </h2>
                <Carousel setApi={setApi} className="w-full">
                    <CarouselContent>
                        {kekosiTestimonials.map((testimonial, index) => (
                            <CarouselItem className="lg:basis-1/2" key={index}>
                                <div className="bg-muted rounded-md h-full lg:col-span-2 p-6 aspect-video flex justify-between flex-col">
                                    <User className="w-8 h-8 stroke-1" />
                                    <div className="flex flex-col gap-4">
                                        <div className="flex flex-col">
                                            <h3 className="text-xl tracking-tight">
                                                {testimonial.quote}
                                            </h3>
                                            <p className="text-muted-foreground max-w-xs text-base">
                                                Strategic partnership and measurable results.
                                            </p>
                                        </div>
                                        <p className="flex flex-row gap-2 text-sm items-center">
                                            <span className="text-muted-foreground">By</span>{" "}
                                            <Avatar className="h-6 w-6">
                                                <AvatarFallback className="bg-primary text-primary-foreground">
                                                    {testimonial.avatar}
                                                </AvatarFallback>
                                            </Avatar>
                                            <span>{testimonial.author}</span>
                                        </p>
                                    </div>
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                </Carousel>
            </div>
        </div>
    );
}

export { Testimonials };
