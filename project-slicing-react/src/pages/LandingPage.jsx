import React from "react";
import { Layout } from "@/components/layout/Layout";
import { Hero } from "@/features/landing/components/Hero";
import { Stats } from "@/features/landing/components/Stats";
import { Features } from "@/features/landing/components/Features";
import { Testimonials } from "@/features/landing/components/Testimonials";
import { Pricing } from "@/features/landing/components/Pricing";
import { FAQ } from "@/features/landing/components/FAQ";

export const LandingPage = () => {
    return (
        <Layout>
            <Hero></Hero>
            <Stats></Stats>
            <Features></Features>
            <Testimonials></Testimonials>
            <Pricing></Pricing>
        </Layout>
    );
};