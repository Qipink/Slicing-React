import React from "react";
import { Container } from "@/components/ui/Container";

const FAQS = [
    {
        q: "What does “slicing” mean?",
        a: "Slicing means breaking a page into reusable UI components, then rebuilding it using those components."
    },
    {
        q: "Should we slice by section or by UI pattern?",
        a: "Start by section, then extract repeated patterns like buttons, cards, badges, and layout wrappers."
    },
    {
        q: "Can we change the design?",
        a: "Yes. After slicing, you can theme it, add dark mode, or replace content as long as structure remains similar."
    },
]

const FAQ = () => {
    return (
        <section className="section section--alt" id="faq">
            <Container>
                <div className="section__head">
                    <h2 className="section__title">FAQ</h2>
                    <p className="section__subtitle">Each item can become its own component.</p>
                </div>
                <div className="faq">
                    {FAQS.map((item, index) => (
                        <details key={index} className="faq__item" open={index === 0}>
                            <summary className="faq__question">{item.q}</summary>
                            <div className="faq__answer">{item.a}</div>
                        </details>
                    ))}
                </div>
            </Container>
        </section>
    )
}

export { FAQ };