import React from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

const PLANS = [
    {
        name: "Starter",
        desc: "For beginners who want a clean template.",
        price: "0",
        features: ["1 landing page", "Basic components", "Community access"],
        isFeatured: false,
        btnVariant: "secondary",
    },
    {
        name: "Pro",
        desc: "For students slicing weekly challenges.",
        price: "9",
        features: ["10 templates", "Component checklist", "Priority support"],
        isFeatured: true,
        tag: "Most popular",
        btnVariant: "primary",
    },
    {
        name: "Team",
        desc: "For group practice and code reviews.",
        price: "29",
        features: ["Unlimited templates", "Team guidelines", "Review sessions"],
        isFeatured: false,
        btnVariant: "secondary",
    },
]

const Pricing = () => {
    return (
        <section className="section" id="pricing">
            <Container>
                <div className="section__head">
                    <h2 className="section__title">Pricing</h2>
                    <p className="section__subtitle">
                        Three cards with a highlighted plan. Great for component variants.
                    </p>
                </div>

                <div className="grid grid--3">
                    {PLANS.map((plan) => (
                        <article
                            key={plan.name}
                            className={`price-card ${plan.isFeatured ? "price-card--featured" : ""
                                }`}>
                            {plan.isFeatured && (
                                <div className="price-card__tag">{plan.tag}</div>
                            )}
                            <h3 className="price-card__title">{plan.name}</h3>
                            <p className="price-card__desc">{plan.desc}</p>

                            <div className="price-card__price">
                                <span className="price-card__currency">$</span>
                                <span className="price-card__amount">{plan.price}</span>
                                <span className="price-card__period">/mo</span>
                            </div>

                            <ul className="list list--compact">
                                {plan.features.map((feature) => (
                                    <li key={feature} className="list__item">
                                        <span className="check">✓</span> {feature}
                                    </li>
                                ))}
                            </ul>

                            <Button variant={plan.btnVariant} size="full" href="#">
                                Choose {plan.name}
                            </Button>
                        </article>
                    ))}
                </div>
            </Container>
        </section>
    )
}

export { Pricing };