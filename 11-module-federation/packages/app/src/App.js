import React, { Suspense } from "react";
import { BrowserRouter as Router, Link, Routes, Route } from 'react-router-dom'
import { Nav, Navbar, NavItem } from 'reactstrap'

import './App.css'

export default function App() {
    // Usar o lazy loading para carregar apps no Module Federation
    const HomePage = React.lazy(() => import("HomeApp/HomePage"))
    const ContactPage = React.lazy(() => import("ContactApp/ContactPage"))

    return (
        <Router>
            <div>
                <Navbar color="light" light expand="md">
                    <Nav className="mr-auto" navbar>
                        <NavItem>
                            <Link to="/">Home</Link>
                        </NavItem>
                        <NavItem>
                            <Link to="/contact">Contact</Link>
                        </NavItem>
                    </Nav>
                </Navbar>
                <Routes>
                    <Route 
                        path="/" 
                        element={
                            <Suspense fallback={<div>Carregando...</div>}>
                                <HomePage />
                            </Suspense>
                        } 
                    />
                    <Route 
                        path="/contact" 
                        element={
                            <Suspense fallback={<div>Carregando...</div>}>
                                <ContactPage />
                            </Suspense>
                        } 
                    />
                </Routes>
            </div>
        </Router>
    )
}