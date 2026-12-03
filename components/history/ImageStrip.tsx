"use client";

import Image from "next/image";
import { Marquee } from "@/components/brand/Ticker";
import Image1 from "@/public/carousel_images/carousel1.png";
import Image2 from "@/public/carousel_images/carousel2.png";
import Image3 from "@/public/carousel_images/carousel3.png";
import Image4 from "@/public/carousel_images/carousel4.png";
import Image5 from "@/public/carousel_images/carousel5.png";
import Image6 from "@/public/carousel_images/carousel6.png";
import Image7 from "@/public/carousel_images/carousel7.png";
import Image8 from "@/public/carousel_images/carousel8.png";

const IMAGES = [Image1, Image2, Image3, Image4, Image5, Image6, Image7, Image8];

/** Screenshots drifting by. Scrolling speeds them up, scrolling back turns them around. */
export default function ImageStrip() {
    return (
        <Marquee speed={40} className="py-2">
            {IMAGES.map((img, i) => (
                <div key={i} className={`notch mr-4 shrink-0 overflow-hidden ${i % 2 ? "mt-8" : ""}`}>
                    <Image src={img} alt="" sizes="420px" placeholder="blur" className="h-56 w-auto sm:h-72" />
                </div>
            ))}
        </Marquee>
    );
}
