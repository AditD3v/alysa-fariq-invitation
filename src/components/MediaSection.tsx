import {
    useEffect,
    useRef,
} from "react";

import { MapPin } from "lucide-react";

import Countdown from "./Countdown";

import {
    wedding,
    type Section,
    type OverlayPosition,
} from "../config";

type MediaSectionProps = {
    section: Section;
    enabled: boolean;
};

function getPositionStyle(
    position: OverlayPosition
) {
    return {
        left: `${position.x}%`,
        top: `${position.y}%`,
        width: `${position.width}%`,
    };
}

export default function MediaSection({
    section,
    enabled,
}: MediaSectionProps) {
    const sectionRef =
        useRef<HTMLElement>(null);

    const videoRef =
        useRef<HTMLVideoElement>(null);

    /* =====================================
       VIDEO PLAYBACK
    ===================================== */

    useEffect(() => {
        const element =
            sectionRef.current;

        const video =
            videoRef.current;

        if (!element || !video) return;

        if (!enabled) {
            video.pause();

            return;
        }

        if (!("IntersectionObserver" in window)) {
            void video.play().catch(() => { });

            return () => {
                video.pause();
            };
        }

        const observer =
            new IntersectionObserver(
                ([entry]) => {
                    if (entry.isIntersecting) {
                        void video.play().catch(
                            () => { }
                        );
                    } else {
                        video.pause();
                    }
                },
                {
                    threshold: 0.15,
                }
            );

        observer.observe(element);

        return () => {
            observer.disconnect();

            video.pause();
        };
    }, [enabled, section.video]);

    /* =====================================
       OVERLAY CONFIGURATION
    ===================================== */

    const defaultPosition =
        section.overlayPosition || {
            x: 50,
            y: 85,
            width: 65,
        };

    const countdownPosition =
        section.countdownPosition ||
        defaultPosition;

    const mapsPosition =
        section.mapsPosition ||
        defaultPosition;

    const showCountdown =
        section.overlay === "countdown" ||
        section.overlay === "both";

    const showMaps =
        section.overlay === "maps" ||
        section.overlay === "both";

    const countdownTarget =
        section.countdownTarget ||
        wedding.target;

    /* =====================================
       RENDER
    ===================================== */

    return (
        <section
            ref={sectionRef}
            id={section.id}
            className="media-section"
            aria-label={section.label}
            style={
                section.background
                    ? {
                        backgroundImage:
                            `url("${section.background}")`,
                    }
                    : undefined
            }
        >
            <video
                ref={videoRef}
                className="section-video"
                src={section.video}
                muted
                loop
                playsInline
                preload="metadata"
                aria-hidden="true"
            />

            {showCountdown && (
                <div
                    className="media-overlay countdown-overlay"
                    style={getPositionStyle(
                        countdownPosition
                    )}
                >
                    <Countdown
                        target={countdownTarget}
                    />
                </div>
            )}

            {showMaps && section.mapsUrl && (
                <div
                    id="location"
                    className="media-overlay maps-overlay"
                    style={getPositionStyle(
                        mapsPosition
                    )}
                >
                    <a
                        href={section.mapsUrl}
                        className="wedding-button maps-button"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <MapPin size={16} />

                        {section.mapsButtonText ||
                            "Lihat Lokasi"}
                    </a>
                </div>
            )}
        </section>
    );
}