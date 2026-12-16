
"use client";

import React, { useEffect, useRef } from "react";
import "@/styles/components/common/CustomCursor.css";
import {PiCursorClickFill} from "react-icons/pi";

const CustomCursor: React.FC = () => {
    const dotRef = useRef<HTMLDivElement>(null);

    const handleMouseDown = () => dotRef.current?.classList.add("clicking");
    const handleMouseUp = () => dotRef.current?.classList.remove("clicking");

    useEffect(() => {
        if (window.matchMedia("(hover: none)").matches) return;

        const handleMouseMove = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            const hovering = !!target.closest(
                '[data-cursor="pointer"], a, button'
            );

            if (!dotRef.current) return;

            dotRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
            dotRef.current.classList.toggle("hovering", hovering);
        };

        window.addEventListener("mousemove", handleMouseMove);
        window.addEventListener("mousedown", handleMouseDown);
        window.addEventListener("mouseup", handleMouseUp);
    }, []);

    if (
        typeof window !== "undefined" &&
        window.matchMedia("(hover: none)").matches
    ) {
        return null;
    }

    return (
        <div ref={dotRef} className="cursor-dot">
            <PiCursorClickFill className="cursor-icon" size={24} />
        </div>
    );
};

export default CustomCursor;
