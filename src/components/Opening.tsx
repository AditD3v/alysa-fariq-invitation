import { MailOpen } from "lucide-react";

import { wedding } from "../config";

/* =====================================
   TYPES
===================================== */

type OpeningProps = {
    guest: string;
    onOpen: () => void;
};

/* =====================================
   OPENING COMPONENT
===================================== */

export default function Opening({
    guest,
    onOpen,
}: OpeningProps) {

    const position =
        wedding.opening.position;

    return (
        <section
            className="opening-section"
            aria-label="Pembuka undangan"
        >

            {/* =====================================
                OPENING VIDEO
            ===================================== */}

            <video
                className="opening-video"
                src={wedding.opening.video}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-hidden="true"
            />

            {/* =====================================
                GUEST INFORMATION
            ===================================== */}

            <div
                className="opening-overlay"
                style={{
                    left: `${position.x}%`,

                    top: `${position.y}%`,

                    width: `${position.width}%`,
                }}
            >

                <p className="guest-prefix">
                    {wedding.opening.guestPrefix}
                </p>

                <h1 className="guest-name">
                    {guest}
                </h1>

                {/* =====================================
                    OPEN INVITATION BUTTON
                ===================================== */}

                <button
                    type="button"
                    className="wedding-button opening-button"
                    onClick={onOpen}
                >
                    <MailOpen size={17} />

                    {wedding.opening.buttonText}
                </button>

            </div>

        </section>
    );
}