import surfaces from './assets/surfaces.webp'
import cutouts from './assets/cutouts.webp'
import bgmAudio from './assets/bgm.mp3'
import atlas from './atlas.json'

export const music = {
  src: bgmAudio,
  title: 'Utha Likumahuwa — Sesaat Kau Hadir',
}

const standing = (id, src, crop, width, depth, x = 0, mirrored = false, sway, glow, candleGlow = false) => ({
  id,
  src,
  crop,
  width,
  height: (width * crop[3]) / crop[2],
  depth,
  x,
  mirrored,
  sway,
  glow,
  candleGlow,
})

const textAnim = { type: 'clarify', dur: 1850, intensity: 0.5 }

// Google Apps Script Web App URL synced with Annisa & Wawan's Google Sheet RSVP database.
export const rsvpEndpoint = 'https://script.google.com/macros/s/AKfycbx1CJAoFPhweQBQQSWk7-Gl88AWhfo7Jwmko5qphMh--qs8f-UZZ5iuc4iYaz6aQeG2/exec'

export const content = {
  envelope: {
    brand: 'riungin.id',
    subtitle: 'THE ENGAGEMENT OF',
    initials: 'Annisa & Wawan',
    guestPrefix: 'Kepada Yth.',
    defaultGuest: 'Tamu Undangan',
    date: '25.12.26',
    openLabel: 'Buka undangan',
    closeLabel: 'Tutup undangan',
  },
  heading: {
    eyebrow: 'The Engagement Of',
    title: 'Annisa & Wawan',
    tagline: '',
    honoree: '',
  },
  nameplate: {
    event: 'Lamaran',
    dateTime: 'Jumat, 25 Desember 2026 · 16.00 – 18.30 WIB',
    venueName: 'Resto Boros Bamboe - Bekasi Timur',
    venueMapUrl:
      'https://www.google.com/maps/search/?api=1&query=Resto+Boros+Boemboe+Bekasi+Timur',
    note: 'Terima kasih telah hadir dan menjadi bagian dari\nhari bahagia kami, semoga kebahagiaan hari ini\njuga membawa kebahagiaan untuk kita semua',
    signoff: 'Annisa & Wawan',
  },
  rsvp: {
    triggerLabel: 'Konfirmasi Kehadiran',
    nameLabel: 'Nama Anda',
    namePlaceholder: 'Tulis nama Anda...',
    question: 'Apakah Anda akan hadir?',
    yesLabel: 'Hadir',
    noLabel: 'Tidak Hadir',
    noteText: 'Kehadiran dan doa restu Bapak/Ibu/Saudara/i merupakan kebahagiaan tersendiri bagi kami.',
    submitLabel: 'Submit Konfirmasi',
    confirmedTitle: 'Anda sudah konfirmasi',
    changeLabel: 'Ubah',
  },
}

export const sideLayerVariants = {
  lantern: [
    standing('porcelain-lantern', cutouts, atlas.lantern, 46, 128, -130, false, undefined, undefined, true),
    standing('porcelain-lantern', cutouts, atlas.lantern, 46, 128, 130, true, undefined, undefined, true),
  ],
  vase: [
    standing('porcelain-blue-vase', cutouts, atlas.blueVase, 62, 132, -132, false, 0.9),
    standing('porcelain-blue-vase', cutouts, atlas.blueVase, 62, 132, 132, true, 0.9),
  ],
}

export const design = {
  id: 'inv-annisa-wawan',
  textAnim,
  cover: {
    upperAccent: { art: cutouts, crop: atlas.coverAccent },
    art: surfaces,
    crop: atlas.backdrop,
    grain: surfaces,
    grainCrop: atlas.grain,
    seal: cutouts,
    sealCrop: atlas.seal,
    sealY: 57.2,
    color: '#c2daf0',
    foil: '#243d70',
    subtitleY: 23.6,
    initialsY: 34.4,
    guestY: 79,
    dateY: 91.5,
    upperShape: 'polygon(0 0, 100% 0, 100% 24%, 54% 66.0%, 52% 67.1%, 50% 67.5%, 48% 67.1%, 46% 66.0%, 0 24%)',
    lowerShape: 'polygon(0 87%, 50% 42%, 100% 87%, 100% 100%, 0 100%)',
    lowerEdgeShape: 'polygon(0 87%, 50% 42%, 100% 87%, 100% 87.3%, 50% 42.3%, 0 87.3%)',
  },
  backdrop: {
    art: surfaces,
    crop: atlas.backdrop,
    eyebrowInk: '#39578f',
    titleInk: '#243d70',
    taglineInk: '#4a689c',
    honoreeInk: '#2c4880',
  },
  floor: {
    art: surfaces,
    crop: atlas.floor,
  },
  layers: [
    // Refined bridal 3D engagement diorama:
    // 1) Fluted porcelain pedestal with pearl-trimmed navy velvet swag, open heart ring box, crest & dainty bouquet florals
    // 2) Petite glowing blue-and-ivory porcelain candle lanterns recessed gently at depth 128 (or ?side=vase)
    standing('coquette-ring-pedestal', cutouts, atlas.main, 214, 118, 0),
    ...sideLayerVariants.lantern,
  ],
  nameplate: {
    art: cutouts,
    crop: atlas.plate,
    width: 306,
    height: 199,
    fields: [
      { key: 'event', y: 17.5, size: 0.068, ink: '#fffdf7', font: 'display-name' },
      { key: 'dateTime', y: 31.5, size: 0.0305, ink: '#e5effb', font: 'serif', tracking: '.012em' },
      { key: 'venueName', kind: 'location', mapKey: 'venueMapUrl', y: 43.0, size: 0.026, ink: '#ffffff', font: 'caps', tracking: '.03em' },
      { key: 'note', y: 56.5, size: 0.0295, ink: '#e2edf9', font: 'note' },
      { key: 'signoff', y: 80.5, size: 0.032, ink: '#fff5df', font: 'signoff' },
    ],
  },
}
