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
        <section className="section" id="features">
            <Container>
                <div className="section__head">
                    <h2 className="section__title">Features made for slicing practice</h2>
                    <p className="section__subtitle">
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

                <div className="split">
                    <div className="split__media" aria-hidden="true">
                        <div className="mock">
                            <div className="mock__badge">UI Kit</div>
                            <div className="mock__title">Component Library</div>
                            <div className="mock__row">
                                <div className="chip">Button</div>
                                <div className="chip">Card</div>
                                <div className="chip">Badge</div>
                                <div className="chip">Modal</div>
                            </div>
                            <div className="mock__row">
                                <div className="bar"></div>
                                <div className="bar"></div>
                                <div className="bar"></div>
                            </div>
                        </div>
                    </div>

                    <div className="split__content">
                        <h3 className="split__title">Recommended slicing approach</h3>
                        <ul className="list">
                            <li className="list__item"><span className="check">✓</span> Start from layout: container, grid, split</li>
                            <li className="list__item"><span className="check">✓</span> Extract repeated UI: buttons, cards, badges</li>
                            <li className="list__item"><span className="check">✓</span> Use props for text and variants</li>
                            <li className="list__item"><span className="check">✓</span> Keep CSS modular: component blocks</li>
                        </ul>
                        <div className="split__cta">
                            <Button variant="secondary" href="#pricing">View pricing</Button>
                            <Button variant="ghost" href="#faq">Read FAQ</Button>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    )
}

export { Features };