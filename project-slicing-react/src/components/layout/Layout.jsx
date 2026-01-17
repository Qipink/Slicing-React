import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const Layout = ({ children }) => {
    return (
        <div
            style={{
                display: 'flex',
                flexDirection: 'column',
                minHeight: '100vh',
            }}>
                <Navbar></Navbar>
                <main style={{flex: 1}}>
                    {children}
                </main>

                <Footer></Footer>
        </div>
    );
};

export { Layout };