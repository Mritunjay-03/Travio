"use client";

interface loaderProps {
    size?: number;
    borderWidth?: number;
    color?: String;
    className?: String;
}

export default function Loader({
    size = 20,
    borderWidth = 2,
    color= "border-white",
    className="",
}: loaderProps) {
    return (
        <div className={`animate-spin rounded-full border-t-transparent ${color} ${className}`}
            style={{
                width:size,
                height:size,
                borderWidth: borderWidth,
            }}
        ></div>
    )
}