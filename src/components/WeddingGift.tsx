import {
    useEffect,
    useRef,
    useState,
} from "react";

import {
    Gift,
    Copy,
    Check,
    CreditCard,
    ChevronDown,
    ChevronUp,
    MapPin,
} from "lucide-react";

import { wedding } from "../config";

type WeddingGiftProps = {
    id: string;
    background?: string;
};

export default function WeddingGift({
    id,
    background,
}: WeddingGiftProps) {
    const [expanded, setExpanded] =
        useState(
            wedding.gift.defaultExpanded
        );

    const [copied, setCopied] =
        useState<string | null>(null);

    const [copyError, setCopyError] =
        useState("");

    const timerRef =
        useRef<number | null>(null);

    useEffect(() => {
        return () => {
            if (timerRef.current !== null) {
                window.clearTimeout(
                    timerRef.current
                );
            }
        };
    }, []);

    async function copyText(
        text: string,
        key: string
    ) {
        try {
            setCopyError("");

            await navigator.clipboard.writeText(
                text
            );

            setCopied(key);

            if (timerRef.current !== null) {
                window.clearTimeout(
                    timerRef.current
                );
            }

            timerRef.current =
                window.setTimeout(() => {
                    setCopied(null);
                }, 2000);

        } catch {
            setCopyError(
                "Tidak dapat menyalin otomatis. Silakan salin secara manual."
            );
        }
    }

    const hasAccounts =
        wedding.accounts.length > 0;

    const hasAddress =
        wedding.gift.showAddress &&
        Boolean(wedding.gift.address);

    if (!hasAccounts && !hasAddress) {
        return null;
    }

    return (
        <section
            id={id}
            className="content-section gift-section"
            style={
                background
                    ? {
                        backgroundImage:
                            `url("${background}")`,
                    }
                    : undefined
            }
        >
            <div className="section-content reveal-content">
                <div className="section-heading">
                    <Gift
                        size={30}
                        strokeWidth={1.3}
                    />

                    <h2 className="section-title">
                        {wedding.gift.title}
                    </h2>

                    <p className="section-description">
                        {wedding.gift.description}
                    </p>
                </div>

                <button
                    type="button"
                    className="wedding-button gift-toggle"
                    aria-expanded={expanded}
                    onClick={() => {
                        setExpanded(
                            (previous) => !previous
                        );
                    }}
                >
                    <Gift size={17} />

                    {expanded
                        ? "Tutup Detail"
                        : "Lihat Detail"}

                    {expanded ? (
                        <ChevronUp size={16} />
                    ) : (
                        <ChevronDown size={16} />
                    )}
                </button>

                {expanded && (
                    <div className="gift-details">
                        {wedding.accounts.map(
                            (account, index) => {
                                const key =
                                    `account-${index}`;

                                return (
                                    <article
                                        key={key}
                                        className="bank-card"
                                    >
                                        <div className="bank-card-header">
                                            <h3>
                                                {account.bank}
                                            </h3>

                                            <CreditCard
                                                size={26}
                                                strokeWidth={1.5}
                                            />
                                        </div>

                                        <div className="bank-card-divider" />

                                        <p className="bank-label">
                                            Nomor Rekening
                                        </p>

                                        <p className="bank-number">
                                            {account.number}
                                        </p>

                                        <p className="bank-label">
                                            Atas Nama
                                        </p>

                                        <p className="bank-owner">
                                            {account.name}
                                        </p>

                                        <button
                                            type="button"
                                            className="wedding-button copy-button"
                                            onClick={() => {
                                                void copyText(
                                                    account.number,
                                                    key
                                                );
                                            }}
                                        >
                                            {copied === key ? (
                                                <Check size={15} />
                                            ) : (
                                                <Copy size={15} />
                                            )}

                                            {copied === key
                                                ? "Tersalin"
                                                : "Salin Nomor Rekening"}
                                        </button>
                                    </article>
                                );
                            }
                        )}

                        {hasAddress && (
                            <article className="bank-card">
                                <div className="bank-card-header">
                                    <h3>Kirim Kado</h3>

                                    <MapPin size={24} />
                                </div>

                                <div className="bank-card-divider" />

                                {wedding.gift.recipient && (
                                    <>
                                        <p className="bank-label">
                                            Nama Penerima
                                        </p>

                                        <p className="bank-owner">
                                            {wedding.gift.recipient}
                                        </p>
                                    </>
                                )}

                                <p className="bank-label">
                                    Alamat Pengiriman
                                </p>

                                <p className="gift-address">
                                    {wedding.gift.address}
                                </p>

                                <button
                                    type="button"
                                    className="wedding-button copy-button"
                                    onClick={() => {
                                        void copyText(
                                            wedding.gift.address,
                                            "address"
                                        );
                                    }}
                                >
                                    {copied === "address" ? (
                                        <Check size={15} />
                                    ) : (
                                        <Copy size={15} />
                                    )}

                                    {copied === "address"
                                        ? "Tersalin"
                                        : "Salin Alamat"}
                                </button>
                            </article>
                        )}

                        {copyError && (
                            <p
                                className="feedback error"
                                role="status"
                            >
                                {copyError}
                            </p>
                        )}
                    </div>
                )}
            </div>
        </section>
    );
}