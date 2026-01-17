import React from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

const FeatureCards = [
    {
        title: "Clean spacing",
        icon: "⚡",
        desc: "Consistent paddings and gaps so your components look aligned.",
        link: "#pricing",
        linkText: "Learn more"
    },
    {
        title: "Reusable cards",
        icon: "🧩",
        desc: "Card patterns you can reuse for products, posts, or servces.",
        link: "#testimonials",
        linkText: "See examples"
    },
    {
        title: "Simple colors",
        icon: "🎯",
        desc: "Neutral base with one accent color, easy to theme later.",
        link: "#faq",
        linkText: "How to slice"
    },
]

const Features = () => {
    return (
        <Container id="features">
            <div className="layout__head">
                <h2 className="layout__title">Features made for slicing practice</h2>
                <p className="layout__subtitle">
                    Each block is designed to become a small component.
                </p>
            </div>

            <div className="grid grid--3">
                {FeatureCards.map((card) => (
                    <article key={card.title} className="feature-card">
                        <div className="icon-bubble" aria-hidden="true">
                            {card.icon}
                        </div>
                        <h3 className="feature-card__title">{card.title}</h3>
                        <p className="feature-card__text">{card.desc}</p>
                        <a href={card.link} className="feature-card__link">
                            {card.linkText}
                        </a>
                    </article>
                ))}
            </div>
        </Container>
    )
}

export {Features};