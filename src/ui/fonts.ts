import { Noto_Sans_Kaithi, Noto_Sans_Limbu, Noto_Sans_Tirhuta, Open_Sans, Noto_Sans, Noto_Sans_Newa, Noto_Sans_Devanagari, Alegreya_Sans, Amethysta, Roboto, Gulzar, Jomolhari } from "next/font/google";

export const openSans = Open_Sans({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
});

export const notoSans = Noto_Sans({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
});

export const notoSansNewa = Noto_Sans_Newa({
    subsets: ["newa"],
    weight: ["400"],
})

export const notoSansDevanagari = Noto_Sans_Devanagari({
    subsets: ['devanagari'],
    weight: ['400', '500', '600', '700'],
})

export const alegreyaSans = Alegreya_Sans({
    subsets: ["latin"],
    weight: ["400", "500", "700"],
    fallback: ["Noto Sans Devanagari", "sans-serif"],
    
});

export const amethysta = Amethysta({
    subsets: ["latin"],
    weight: ["400"],
});

export const roboto = Roboto({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
});

export const gulzar = Gulzar({
    subsets: ["arabic"],
    weight: ["400"]
});

export const jomolhari = Jomolhari({
    subsets: ["tibetan"],
    weight: ["400"]
})

export const notoSansKaithi = Noto_Sans_Kaithi({
    subsets: ["kaithi"],
    weight: ["400"],
    preload: false,
});

export const notoSansLimbu = Noto_Sans_Limbu({
    subsets: ["limbu"],
    weight: ["400"],
    preload: false,
});

export const notoSansTirhuta = Noto_Sans_Tirhuta({
    subsets: ["tirhuta"],
    weight: ["400"],
    preload: false,
});