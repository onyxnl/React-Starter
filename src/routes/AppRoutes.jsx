import React, { Suspense, lazy,useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
const Home = lazy(() => import("../pages/Home"));

export default function AppRoutes() {
    return(
        <>
        <Suspense fallback={<p>Loading page...</p>}>
            <Routes>
                <Route path="/" element={<Home />} />
            </Routes>
        </Suspense>
        </>
    )
}