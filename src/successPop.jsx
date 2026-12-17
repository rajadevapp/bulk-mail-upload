import { useState, useEffect } from "react";

export default function SuccessPopup({message = 'Successfully saved!'}) {
    const [showSuccess, setShowSuccess] = useState(true);

    useEffect(() => {
        if (!showSuccess) return;

        const timer = setTimeout(() => {
            setShowSuccess(false);
        }, 3000);

        return () => clearTimeout(timer);
    }, [showSuccess]);

    return (
        <>
            {showSuccess && (
                <div className="fixed top-5 left-5 z-50 flex items-center gap-3
                    bg-green-600 text-white px-4 py-3 rounded-lg shadow-lg
                    min-w-[280px]">

                    <span className="text-lg">✓</span>

                    <p className="text-sm font-medium flex-1">
                        {message}
                    </p>

                    <button
                        onClick={() => setShowSuccess(false)}
                        className="text-white hover:text-green-200 text-xl font-bold"
                    >
                        ×
                    </button>
                </div>
            )}
        </>
    );
}