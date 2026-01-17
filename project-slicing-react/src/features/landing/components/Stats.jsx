import React from "react";
import { Container } from "@/components/ui/Container";

const StatsData = [
    {num: '3', label: 'Page sections'},
    {num: '12', label: 'Reusable components'},
    {num: '1', label: 'CSS file'},
    {num: '0', label: 'Dependencies'},
];

const Stats = () => {
    return (
        <section className="stats">
            <Container>
                <div className="stats__grid">
                    {StatsData.map((item, index) => (
                        <div key={index} className="stat">
                            <div className="stat__num">{item.num}</div>
                            <div className="stat__label">{item.label}</div>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    )
}

export {Stats};