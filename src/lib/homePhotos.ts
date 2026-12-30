import { uploadedImage } from './cms';
// Fotografias ilustrativas da Home, produzidas a partir do ensaio da Graciete.
// Cada espaço tem uma foto para computador e outra para celular, trocáveis pelo editor
// (campos "photo"/"photo_mobile" e "solution_imageN"/"solution_imageN_mobile").
// Os arquivos daqui só aparecem enquanto o campo do editor estiver vazio.
const photos = {
  "hero": {
    "desktop": "S01-Topo-Hero-desktop-1920x800.webp",
    "mobile": "S01-Topo-Hero-mobile-1080x1920.webp",
    "media": "(max-width: 991px)",
    "alt": "Graciete Corrêa, Advisor de estratégia de negócios e pessoas, em cenário corporativo ilustrativo"
  },
  "advisory": {
    "desktop": "S04-A-Advisory-de-Negocios-e-Cultura-desktop-1600x960.webp",
    "mobile": "S04-A-Advisory-de-Negocios-e-Cultura-mobile-1080x810.webp",
    "media": "(max-width: 680px)",
    "alt": "Cena ilustrativa de uma conversa de advisory de negócios e cultura"
  },
  "lideranca": {
    "desktop": "S04-B-Pessoas-Lideranca-e-Performance-desktop-1200x1600.webp",
    "mobile": "S04-B-Pessoas-Lideranca-e-Performance-mobile-1080x720.webp",
    "media": "(max-width: 1024px)",
    "alt": "Cena ilustrativa de desenvolvimento de liderança e acompanhamento de equipe"
  },
  "processos": {
    "desktop": "S04-C-Processos-e-Estrutura-Organizacional-desktop-1440x1200.webp",
    "mobile": "S04-C-Processos-e-Estrutura-Organizacional-mobile-1080x810.webp",
    "media": "(max-width: 680px)",
    "alt": "Cena ilustrativa de análise de processos e estrutura organizacional"
  },
  "fundadora": {
    "desktop": "S06-Fundadora-desktop-1600x900.webp",
    "mobile": "S06-Fundadora-mobile-1280x720.webp",
    "media": "(max-width: 768px)",
    "alt": "Graciete Corrêa, fundadora da PowerRH, em retrato com cenário ilustrativo"
  },
  "diferenciais": {
    "desktop": "S07-Diferenciais-desktop-1600x800.webp",
    "mobile": "S07-Diferenciais-mobile-1080x720.webp",
    "media": "(max-width: 680px)",
    "alt": "Cena ilustrativa de aconselhamento estratégico e parceria profissional"
  },
  "cta": {
    "desktop": "S10-Chamada-Final-desktop-1200x900.webp",
    "mobile": "S10-Chamada-Final-mobile-1080x720.webp",
    "media": "(max-width: 768px)",
    "alt": "Cena ilustrativa de reunião estratégica sobre o futuro de uma empresa"
  }
} as const;

export type HomePhotoKey = keyof typeof photos;

const upload = (value: unknown) => (typeof value === 'string' ? uploadedImage(value)?.url : undefined);

export function getHomePhoto(key: HomePhotoKey, base: string, enabled: boolean, desktopField?: unknown, mobileField?: unknown) {
  if (!enabled) return { desktop: undefined, mobile: undefined, media: undefined, alt: undefined };
  const photo = photos[key];
  const folder = `${base}/assets/imagens-diversas/home-graciete-2026`;
  const desktopUpload = upload(desktopField);
  return {
    desktop: desktopUpload ?? `${folder}/desktop/${photo.desktop}`,
    // Sem foto própria de celular, quem trocou a do computador vê a nova nos dois.
    mobile: upload(mobileField) ?? (desktopUpload ? undefined : `${folder}/mobile/${photo.mobile}`),
    media: photo.media,
    alt: desktopUpload ? undefined : photo.alt,
  };
}
