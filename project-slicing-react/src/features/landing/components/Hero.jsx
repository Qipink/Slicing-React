import React from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

const Hero = () => {
    return (
        <section className="hero">
            <Container className="hero__inner">
                <div className="hero__content">
                    <Badge variant="standard" hasDot className="mb-4">
                        New: Weekly UI challenges for students
                    </Badge>

                    <h1 className="hero__title">
                        Build clean, reusable UI components {" "}
                        <span className="hero__title-accent">fast</span>
                    </h1>

                    <p className="hero__subtitle">
                        A simple landing page template for slicing practice. Your task: break
                        this page into small components and reuse them.
                    </p>

                    <div className="hero__cta">
                        <Button href="#features">Explore features</Button>
                        <Button variant="secondary" href="#faq">
                            How it works
                        </Button>
                    </div>

                    <div className="hero__meta">
                        <div className="avatar-row" aria-label="Happy learners">
                            <span className="avatar avatar--a" aria-hidden="true"></span>
                            <span className="avatar avatar--b" aria-hidden="true"></span>
                            <span className="avatar avatar--c" aria-hidden="true"></span>
                            <span className="avatar avatar--d" aria-hidden="true"></span>
                            <span className="avatar avatar--e" aria-hidden="true"></span>
                            <span className="avatar-row__text">Trusted by 2,400+ learners</span>
                        </div>
                        <div className="rating">
                            <span className="rating__stars" aria-hidden="true">
                                ★★★★★
                            </span>
                            <span className="rating__text">Rated 5/5 stars on Trustpilot</span>
                        </div>
                    </div>
                </div>

                <div className="hero__visual" aria-hidden="true">
                    <div className="card-preview">
                        <div className="card-preview__top">
                            <div className="dot dot--red"></div>
                            <div className="dot dot--yellow"></div>
                            <div className="dot dot--green"></div>
                            <div className="card-preview__title">Dashboard</div>
                        </div>
                        <div className="card-preview__body">
                            <div className="mini-chart"></div>
                            <div className="mini-list">
                                <div className="mini-list__item">
                                    <Badge variant="pill" color="success">Active</Badge>
                                    <span className="mini-list__text">Components built</span>
                                    <span className="mini-list__num">18</span>
                                </div>
                                <div className="mini-list__item">
                                    <Badge variant="pill" color="info">Draft</Badge>
                                    <span className="mini-list__text">In progress</span>
                                    <span className="mini-list__num">6</span>
                                </div>
                                <div className="mini-list__item">
                                    <Badge variant="pill" color="warning">Review</Badge>
                                    <span className="mini-list__text">Needs polish</span>
                                    <span className="mini-list__num">3</span>
                                </div>
                            </div>
                            <div className="mini-cta">
                                <Button size="small" variant="primary">Publish</Button>
                                <Button size="small" variant="ghost">Preview</Button>
                            </div>
                        </div>
                    </div>
                    <div className="blob blob--1"></div>
                    <div className="blob blob--2"></div>
                </div>
            </Container>
        </section>
    )
}

export { Hero };