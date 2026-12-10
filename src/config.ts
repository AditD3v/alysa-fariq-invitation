export type OverlayPosition = {
    x: number;
    y: number;
    width: number;
};

export type Section = {
    id: string;
    label: string;

    type: "video" | "gift" | "rsvp";

    video?: string;

    background?: string;

    aspectRatio?: number;

    overlay?: "countdown" | "maps" | "both";

    overlayPosition?: OverlayPosition;

    countdownTarget?: string;

    countdownPosition?: OverlayPosition;

    mapsPosition?: OverlayPosition;

    mapsUrl?: string;

    mapsButtonText?: string;
};

export type BankAccount = {
    bank: string;
    number: string;
    name: string;
};

export type NavigationIcon =
    | "home"
    | "couple"
    | "event"
    | "location"
    | "gift"
    | "rsvp";

export type NavigationItem = {
    id: string;
    label: string;
    icon: NavigationIcon;
};

/* =====================================
   WEDDING LOCATION
===================================== */

const venue = "Kediaman Mempelai Wanita";

const address =
    "Link. Kesawon Selastri, Serang, Banten";

const mapsAddress =
    "V5VJ+CMG, Jl. Kesawon Terondol, Terondol, Kec. Serang, Kota Serang, Banten 42119";

const mapsUrl =
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(mapsAddress);

/* =====================================
   WEDDING CONFIGURATION
===================================== */

export const wedding = {
    couple: "Alysa & Fariq",

    date: "Selasa, 12 Januari 2027",

    target: "2027-01-12T09:00:00+07:00",

    background: "/assets/images/background.jpeg",

    cover: "/assets/images/share-cover.jpeg",

    /* =====================================
       BRIDE & GROOM
    ===================================== */

    bride: {
        nickname: "Alysa",

        name: "Alysa Komala Putri, S.H.",

        parents:
            "Bapak H. Abas Komarudin & Ibu Novia Widyastuty",

        description: "Putri pertama",
    },

    groom: {
        nickname: "Fariq",

        name: "Fariq Abiyyu Nawar, S.H., M.H., C.C.D.",

        parents:
            "Bapak Edy Nawar & Ibu Asrida",

        description: "Putra pertama",
    },

    /* =====================================
       THEME - IVORY & DUSTY PINK
    ===================================== */

    theme: {
        primary: "#642D3A",

        secondary: "#B98189",

        background: "#F8F3EE",

        text: "#351820",

        accent: "#80545B",

        active: "#642D3A",

        border: "#D5B4B9",

        inputBackground: "#FFFCFA",

        inputText: "#351820",

        navigation: "#642D3A",

        navigationText: "#FFF8F3",

        button: "#642D3A",

        buttonText: "#FFF8F3",

        maxWidth: "480px",
    },

    /* =====================================
       OPENING INVITATION
    ===================================== */

    opening: {
        enabled: true,

        video: "/assets/videos/IMG_01.mp4",

        aspectRatio: 9 / 16,

        guestPrefix:
            "Kepada Yth. Bapak/Ibu/Saudara/i",

        defaultGuest: "Tamu Undangan",

        buttonText: "Buka Undangan",

        position: {
            x: 50,
            y: 86,
            width: 90,
        },
    },

    /* =====================================
       MUSIC PLAYER
    ===================================== */

    music: {
        enabled: true,

        src: "/assets/audio/sampai-jadi-debu.mp3",

        title: "Sampai Jadi Debu - Banda Neira",

        volume: 0.7,

        // Mulai dari menit 01:29.
        startAt: 89,

        loop: true,
    },

    /* =====================================
       WEDDING EVENTS
    ===================================== */

    event: {
        akad: {
            date: "Selasa, 12 Januari 2027",

            time: "09.00 - 11.00 WIB",

            target: "2027-01-12T09:00:00+07:00",

            venue,

            address,

            mapsUrl,
        },

        reception: {
            date: "Selasa, 12 Januari 2027",

            time: "12.00 - 14.00 WIB",

            target: "2027-01-12T12:00:00+07:00",

            venue,

            address,

            mapsUrl,
        },
    },

    /* =====================================
       INVITATION SECTIONS
    ===================================== */

    sections: [
        {
            id: "home",

            label: "Home",

            type: "video",

            video: "/assets/videos/IMG_02.mp4",

            aspectRatio: 9 / 16,
        },

        {
            id: "quote",

            label: "Wedding Quote",

            type: "video",

            video: "/assets/videos/IMG_03.mp4",

            aspectRatio: 9 / 16,
        },

        {
            id: "couple",

            label: "Bride & Groom",

            type: "video",

            video: "/assets/videos/IMG_04.mp4",

            aspectRatio: 9 / 16,
        },

        {
            id: "event",

            label: "Save the Date",

            type: "video",

            video: "/assets/videos/IMG_05.mp4",

            aspectRatio: 9 / 16,

            overlay: "both",

            countdownTarget:
                "2027-01-12T09:00:00+07:00",

            countdownPosition: {
                x: 50,
                y: 82,
                width: 68,
            },

            mapsPosition: {
                x: 50,
                y: 92,
                width: 48,
            },

            mapsUrl,

            mapsButtonText: "Lihat Lokasi",
        },

        {
            id: "gift",

            label: "Wedding Gift",

            type: "gift",
        },

        {
            id: "rsvp",

            label: "RSVP",

            type: "rsvp",
        },

        {
            id: "closing",

            label: "Closing",

            type: "video",

            video: "/assets/videos/IMG_06.mp4",

            aspectRatio: 9 / 16,
        },
    ] as Section[],

    /* =====================================
       BOTTOM NAVIGATION
    ===================================== */

    navigation: {
        enabled: true,

        items: [
            {
                id: "home",
                label: "Home",
                icon: "home",
            },
            {
                id: "couple",
                label: "Couple",
                icon: "couple",
            },
            {
                id: "event",
                label: "Event",
                icon: "event",
            },
            {
                id: "location",
                label: "Map",
                icon: "location",
            },
            {
                id: "gift",
                label: "Gift",
                icon: "gift",
            },
            {
                id: "rsvp",
                label: "RSVP",
                icon: "rsvp",
            },
        ] as NavigationItem[],

        aliases: {
            quote: "home",

            closing: "rsvp",
        } as Record<string, string>,
    },

    /* =====================================
       BANK ACCOUNTS
    ===================================== */

    accounts: [
        {
            bank: "BCA",

            number: "5410566259",

            name: "Alysa",
        },
    ] as BankAccount[],

    /* =====================================
       WEDDING GIFT
    ===================================== */

    gift: {
        title: "Wedding Gift",

        description:
            "Doa restu Anda merupakan hadiah terindah bagi kami. Bagi yang ingin berbagi tanda kasih, dapat melalui rekening berikut:",

        address: "",

        recipient: "",

        showAddress: false,

        defaultExpanded: false,
    },

    /* =====================================
       RSVP CONFIGURATION
    ===================================== */

    rsvp: {
        enabled: true,

        // Masukkan URL Google Apps Script
        apiUrl: "https://script.google.com/macros/s/AKfycbznoU1uNKQaJ_e-_ydvPjqNbR1bKs61tqAW1QZZ9preDsuh_Ffc3mFQuVf8A86Vc43k/exec",

        title:
            "Konfirmasi Kehadiran dan Ucapan Doa",

        wishesTitle: "Ucapan Tamu",

        maxGuests: 5,

        submitText: "Kirim",
    },
};