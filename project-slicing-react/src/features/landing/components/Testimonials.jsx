import React from "react";
import { Container } from "@/components/ui/Container";

const TestimonialDatas = [
    {
        name: "Alya",
        role: "Frontend student",
        text: "“I finally understood how to split a page into components without overthinking.”",
        avatar: "avatar--a",
    },
    {
        name: "Bima",
        role: "Bootcamp participant",
        text: "“The section layout is clean and the cards are perfect for reuse.”",
        avatar: "avatar--c",
    },
    {
        name: "Citra",
        role: "Junior developer",
        text: "“Easy to theme. I swapped colors and added dark mode in 10 minutes.”",
        avatar: "avatar--e",
    },
]

const Testimonials = () => {
    return (
        <section className="section section--alt" id="testimonials">
            <Container>
                <div className="section__head">
                    <h2 className="section__title">Loved by learners.</h2>
                    <p className="section__subtitle">
                        Great for practicing props, lists, and layout.
                    </p>
                </div>

                <div className="grid grid--3">
                    {TestimonialDatas.map((t) => (
                        <article key={t.name} className="testimonial">
                            <p className="testimonial__text">{t.text}</p>
                            <div className="testimonial__meta">
                                <span className={`avatar ${t.avatar}`} aria-hidden="true"></span>
                                <div>
                                    <div className="testimoials__name">{t.name}</div>
                                    <div className="testimoials__role">{t.role}</div>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </Container >
        </section>
    )
}

export { Testimonials };