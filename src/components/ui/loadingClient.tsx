// ClientComponent.tsx
"use client";
import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import SplashScreen from "./splashScreen";

export default function LoadingClient({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const isHome = pathname === "/";
    const [isLoading, setIsLoading] = useState(isHome);

    useEffect(() => {
        if (isLoading) {
            return;
        }
    }, [isLoading]);

    return (
        <body className="bg-gray-100 text-black ">
            {isLoading && isHome ? (
                <SplashScreen finishLoading={() => setIsLoading(false)} />
            ) : (
                <>{children}</>
            )}
        </body>
    );
}
