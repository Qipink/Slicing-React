import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/features/landing/components/Hero";
import { Stats } from "@/features/landing/components/Stats";
import { Features } from "@/features/landing/components/Features";
import { Testimonials } from "@/features/landing/components/Testimonials";
import { Pricing } from "@/features/landing/components/Pricing";
import { FAQ } from "@/features/landing/components/FAQ";

export const LandingPage = () => {
    return (
        <body>
            <Navbar></Navbar>
            <Hero></Hero>
            <Stats></Stats>
            <Features></Features>
            <Testimonials></Testimonials>
            <Pricing></Pricing>
            <FAQ></FAQ>
            <Footer></Footer>
        </body>
    );
};