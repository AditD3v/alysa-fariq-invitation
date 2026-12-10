import {
    useCallback,
    useEffect,
    useRef,
    useState,
    type FormEvent,
} from "react";

import {
    Send,
    MessageCircleHeart,
    RefreshCw,
    LoaderCircle,
    CircleCheck,
    CircleAlert,
} from "lucide-react";

import {
    getWishes,
    submitRsvp,
    type Attendance,
    type Wish,
} from "../services/rsvp.service";

import { wedding } from "../config";

type RsvpProps = {
    id: string;
    guest: string;
    background?: string;
};

type Feedback = {
    type: "success" | "error";
    message: string;
};

function formatTimestamp(
    timestamp: string
): string {
    const date = new Date(timestamp);

    if (Number.isNaN(date.getTime())) {
        return "";
    }

    return new Intl.DateTimeFormat(
        "id-ID",
        {
            day: "numeric",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            timeZone: "Asia/Jakarta",
        }
    ).format(date);
}

export default function Rsvp({
    id,
    guest,
    background,
}: RsvpProps) {
    const [name, setName] =
        useState(
            guest === wedding.opening.defaultGuest
                ? ""
                : guest
        );

    const [attendance, setAttendance] =
        useState<Attendance>("Hadir");

    const [guests, setGuests] =
        useState(1);

    const [message, setMessage] =
        useState("");

    const [wishes, setWishes] =
        useState<Wish[]>([]);

    const [loading, setLoading] =
        useState(false);

    const [submitting, setSubmitting] =
        useState(false);

    const [wishesError, setWishesError] =
        useState("");

    const [feedback, setFeedback] =
        useState<Feedback | null>(null);

    const submitLock =
        useRef(false);

    const requestId =
        useRef(0);

    /* =====================================
       LOAD WISHES
    ===================================== */

    const loadWishes = useCallback(
        async () => {
            const currentRequest =
                ++requestId.current;

            try {
                setLoading(true);

                setWishesError("");

                const data =
                    await getWishes();

                if (
                    currentRequest ===
                    requestId.current
                ) {
                    setWishes(data);
                }

            } catch (error) {
                if (
                    currentRequest ===
                    requestId.current
                ) {
                    setWishesError(
                        error instanceof Error
                            ? error.message
                            : "Gagal memuat ucapan tamu."
                    );
                }

            } finally {
                if (
                    currentRequest ===
                    requestId.current
                ) {
                    setLoading(false);
                }
            }
        },
        []
    );

    useEffect(() => {
        void loadWishes();

        return () => {
            requestId.current += 1;
        };
    }, [loadWishes]);

    /* =====================================
       HANDLE SUBMISSION
    ===================================== */

    async function handleSubmit(
        event: FormEvent<HTMLFormElement>
    ) {
        event.preventDefault();

        if (submitLock.current) return;

        if (!name.trim()) {
            setFeedback({
                type: "error",

                message:
                    "Silakan masukkan nama terlebih dahulu.",
            });

            return;
        }

        submitLock.current = true;

        setSubmitting(true);

        setFeedback(null);

        try {
            await submitRsvp({
                name: name.trim(),

                attendance,

                guests:
                    attendance === "Hadir"
                        ? guests
                        : 0,

                message: message.trim(),
            });

            setFeedback({
                type: "success",

                message:
                    "Konfirmasi berhasil dikirim.",
            });

            setMessage("");

            setGuests(
                attendance === "Hadir"
                    ? 1
                    : 0
            );

            void loadWishes();

        } catch (error) {
            setFeedback({
                type: "error",

                message:
                    error instanceof Error
                        ? error.message
                        : "Gagal mengirim konfirmasi.",
            });

        } finally {
            submitLock.current = false;

            setSubmitting(false);
        }
    }

    const guestOptions =
        Array.from(
            {
                length:
                    wedding.rsvp.maxGuests,
            },
            (_, index) => index + 1
        );

    return (
        <section
            id={id}
            className="content-section rsvp-section"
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
                    <MessageCircleHeart
                        size={31}
                        strokeWidth={1.4}
                    />

                    <h2 className="section-title">
                        RSVP
                    </h2>

                    <p className="section-description">
                        {wedding.rsvp.title}
                    </p>
                </div>

                {/* RSVP FORM */}

                <form
                    className="rsvp-form"
                    onSubmit={handleSubmit}
                >
                    <div className="form-group">
                        <label htmlFor="guest-name">
                            Nama Tamu
                        </label>

                        <input
                            id="guest-name"
                            type="text"
                            value={name}
                            maxLength={120}
                            required
                            placeholder="Masukkan nama Anda"
                            disabled={submitting}
                            onChange={(event) => {
                                setName(
                                    event.target.value
                                );
                            }}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="attendance">
                            Konfirmasi Kehadiran
                        </label>

                        <select
                            id="attendance"
                            value={attendance}
                            disabled={submitting}
                            onChange={(event) => {
                                const value =
                                    event.target.value as Attendance;

                                setAttendance(value);

                                setGuests(
                                    value === "Hadir"
                                        ? 1
                                        : 0
                                );
                            }}
                        >
                            <option value="Hadir">
                                Hadir
                            </option>

                            <option value="Tidak Hadir">
                                Tidak Hadir
                            </option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="guest-count">
                            Jumlah Tamu
                        </label>

                        <select
                            id="guest-count"
                            value={guests}
                            disabled={
                                submitting ||
                                attendance === "Tidak Hadir"
                            }
                            onChange={(event) => {
                                setGuests(
                                    Number(
                                        event.target.value
                                    )
                                );
                            }}
                        >
                            {attendance === "Tidak Hadir" ? (
                                <option value={0}>
                                    0
                                </option>
                            ) : (
                                guestOptions.map((value) => (
                                    <option
                                        key={value}
                                        value={value}
                                    >
                                        {value} Orang
                                    </option>
                                ))
                            )}
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="guest-message">
                            Ucapan Doa
                        </label>

                        <textarea
                            id="guest-message"
                            rows={5}
                            maxLength={1000}
                            value={message}
                            disabled={submitting}
                            placeholder="Tulis ucapan atau doa..."
                            onChange={(event) => {
                                setMessage(
                                    event.target.value
                                );
                            }}
                        />
                    </div>

                    <button
                        type="submit"
                        className="wedding-button rsvp-submit"
                        disabled={submitting}
                    >
                        {submitting ? (
                            <LoaderCircle
                                size={16}
                                className="spin"
                            />
                        ) : (
                            <Send size={16} />
                        )}

                        {submitting
                            ? "Mengirim..."
                            : wedding.rsvp.submitText}
                    </button>

                    {feedback && (
                        <div
                            role="status"
                            className={
                                `feedback ${feedback.type}`
                            }
                        >
                            {feedback.type === "success" ? (
                                <CircleCheck size={17} />
                            ) : (
                                <CircleAlert size={17} />
                            )}

                            <span>
                                {feedback.message}
                            </span>
                        </div>
                    )}
                </form>

                {/* GUEST WISHES */}

                <div className="wishes-section">
                    <h2 className="section-title wishes-title">
                        {wedding.rsvp.wishesTitle}

                        <MessageCircleHeart size={21} />
                    </h2>

                    <div className="wishes-toolbar">
                        <span>
                            {wishes.length} Ucapan
                        </span>

                        <button
                            type="button"
                            className="refresh-button"
                            disabled={loading}
                            onClick={() => {
                                void loadWishes();
                            }}
                        >
                            <RefreshCw
                                size={14}
                                className={
                                    loading
                                        ? "spin"
                                        : ""
                                }
                            />

                            Refresh
                        </button>
                    </div>

                    {loading && (
                        <div className="wishes-state">
                            <LoaderCircle
                                size={24}
                                className="spin"
                            />

                            <p>
                                Memuat ucapan tamu...
                            </p>
                        </div>
                    )}

                    {!loading && wishesError && (
                        <div className="wishes-state">
                            <CircleAlert size={22} />

                            <p>
                                {wishesError}
                            </p>
                        </div>
                    )}

                    {!loading &&
                        !wishesError &&
                        wishes.length === 0 && (
                            <div className="wishes-state">
                                <MessageCircleHeart
                                    size={27}
                                />

                                <p>
                                    Belum ada ucapan.
                                    Jadilah yang pertama
                                    memberikan doa terbaik.
                                </p>
                            </div>
                        )}

                    {!loading &&
                        !wishesError &&
                        wishes.length > 0 && (
                            <div className="wishes-list">
                                {wishes.map(
                                    (wish, index) => (
                                        <article
                                            key={
                                                wish.id ||
                                                `${wish.timestamp}-${index}`
                                            }
                                            className="wish-card"
                                        >
                                            <div className="wish-header">
                                                <strong>
                                                    {wish.name}
                                                </strong>

                                                <span
                                                    className={
                                                        wish.attendance === "Hadir"
                                                            ? "attendance-badge attending"
                                                            : "attendance-badge absent"
                                                    }
                                                >
                                                    {wish.attendance}
                                                </span>
                                            </div>

                                            <p className="wish-date">
                                                {formatTimestamp(
                                                    wish.timestamp
                                                )}
                                            </p>

                                            <p className="wish-message">
                                                {wish.message}
                                            </p>
                                        </article>
                                    )
                                )}
                            </div>
                        )}
                </div>
            </div>
        </section>
    );
}