import React from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

const NavbarLinks = [
    { name: "Features", href: "#features" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Pricing", href: "#pricing" },
    { name: "FAQ", href: "#faq" },
];

const Navbar = () => {
    return (
        <nav className="navbar">
            <Container className="navbar__inner">
                <a className="brand" href="#">
                    <span className="brand__logo" aria-hidden="true">◇</span>
                    <span className="brand__text">Rifqi Rizqullah</span>
                </a>

                <div className="nav" aria-label="Primary">
                    {NavbarLinks.map((links) => (
                        <a key={links.name} href={links.href} className="nav__link">
                            {links.name}
                        </a> 
                    ))}
                </div>

                <div className="navbar__actions">
                    <Button variant="ghost" href='#login'>Sign In</Button>
                    <Button variant="primary" href='#register'>Get Started</Button>
                </div>
            </Container>
        </nav>
    );
};

export { Navbar };