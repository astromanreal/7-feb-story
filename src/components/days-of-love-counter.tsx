"use client";

import { useEffect, useState } from 'react';
import { calculateDaysOfLove } from '@/ai/flows/dynamic-anniversary-counter';
import { Heart } from 'lucide-react';

export function DaysOfLoveCounter() {
    const [days, setDays] = useState<number | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchDays() {
            try {
                // The anniversary story starts on Feb 7 of the previous year.
                const startDate = '2023-02-07';
                const result = await calculateDaysOfLove({ startDate });
                setDays(result.daysOfLove);
            } catch (error) {
                console.error("Failed to calculate days of love:", error);
                // Fallback for display
                setDays(365);
            } finally {
                setLoading(false);
            }
        }
        fetchDays();
    }, []);

    return (
        <div className="mt-4 text-center font-headline text-2xl text-primary animate-in fade-in duration-1000">
            {loading ? (
                <p>Counting our days of love...</p>
            ) : (
                <>
                    <p className="flex items-center justify-center gap-2">
                        {days ?? '365+'} Days of Love <Heart className="inline-block fill-current" />
                    </p>
                    <p className="text-base text-foreground/70 mt-2">
                        And still counting...
                    </p>
                </>
            )}
        </div>
    );
}
