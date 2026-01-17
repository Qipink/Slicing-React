import React from "react";
import { Container } from "@/components/ui/Container";

const FooterLinks = [
    {
        title: "Product",
        links: ["Features", "Pricing", "FAQ"]
    },
    {
        title: "Company",
        links: ["About", "Careers", "Contact"]
    },
    {
        title: "Resources",
        links: ["Docs", "Community", "Support"]
    },
];

const Footer = () => {
    return (
        <footer className="footer">
            <Container className="footer__inner">
                <div className="footer__brand">
                    <div className="brand brand--footer">
                        <span className="brand__logo" aria-hidden='true'>◇</span>
                        <span className="brand__text">Rifqi Rizqullah</span>
                    </div>
                    <p className="footer__text">
                        A simple page for slicing into React components.
                    </p>
                </div>

                <div className="footer__links">
                    {FooterLinks.map((section) => (
                        <div className="link-col" key={section.title}>
                            <div className="link-col__title">{section.title}</div>
                            {section.links.map((link) => (
                                <a key={link} href="#" className="link">
                                    {link}
                                </a>
                            ))}
                        </div>
                    ))}
                </div>
            </Container>

            <Container className="footer__bottom">
                <span>© 2026 Rifqi. All rights reserved.</span>
                <span className="footer__small">Made for HTML/CSS slicing practice.</span>
            </Container>
        </footer>
    );
};

export { Footer };