import {
    useEffect,
    useState,
} from "react";

type CountdownProps = {
    target: string;
};

type CountdownTime = {
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
};

function getRemainingTime(
    target: string
): CountdownTime {
    const targetTime =
        new Date(target).getTime();

    const difference =
        Number.isFinite(targetTime)
            ? Math.max(
                0,
                targetTime - Date.now()
            )
            : 0;

    const totalSeconds =
        Math.floor(difference / 1000);

    return {
        days: Math.floor(
            totalSeconds / 86400
        ),

        hours: Math.floor(
            (totalSeconds % 86400) / 3600
        ),

        minutes: Math.floor(
            (totalSeconds % 3600) / 60
        ),

        seconds: totalSeconds % 60,
    };
}

export default function Countdown({
    target,
}: CountdownProps) {
    const [time, setTime] =
        useState<CountdownTime>(
            () => getRemainingTime(target)
        );

    useEffect(() => {
        const targetTime =
            new Date(target).getTime();

        setTime(
            getRemainingTime(target)
        );

        if (
            !Number.isFinite(targetTime) ||
            targetTime <= Date.now()
        ) {
            return;
        }

        const timer =
            window.setInterval(() => {
                setTime(
                    getRemainingTime(target)
                );

                if (Date.now() >= targetTime) {
                    window.clearInterval(timer);
                }
            }, 1000);

        return () => {
            window.clearInterval(timer);
        };
    }, [target]);

    const items = [
        {
            label: "Hari",
            value: time.days,
        },
        {
            label: "Jam",
            value: time.hours,
        },
        {
            label: "Menit",
            value: time.minutes,
        },
        {
            label: "Detik",
            value: time.seconds,
        },
    ];

    return (
        <div className="countdown-grid">
            {items.map((item) => (
                <div
                    key={item.label}
                    className="countdown-item"
                >
                    <strong>
                        {String(item.value).padStart(
                            2,
                            "0"
                        )}
                    </strong>

                    <span>
                        {item.label}
                    </span>
                </div>
            ))}
        </div>
    );
}