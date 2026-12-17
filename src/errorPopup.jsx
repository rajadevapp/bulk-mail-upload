
import { useState, useEffect } from "react";

export default function ErrorPopup({ message = "Something went wrong!" }) {
    const [showError, setShowError] = useState(true);

    useEffect(() => {
        if (!showError) return;

        const timer = setTimeout(() => {
            setShowError(false);
        }, 3000);

        return () => clearTimeout(timer);
    }, [showError]);

    return (
        <>
            {showError && (
                <div className="fixed top-5 left-5 z-50 flex items-center gap-3
                    bg-red-600 text-white px-4 py-3 rounded-lg shadow-lg
                    min-w-[280px]">

                    <p className="text-sm font-medium flex-1">
                        {message}
                    </p>

                    <button
                        type="button"
                        onClick={() => setShowError(false)}
                        className="text-white hover:text-red-200 text-xl font-bold"
                    >
                        ×
                    </button>
                
                </div>
            )}
        </>
    );
}
