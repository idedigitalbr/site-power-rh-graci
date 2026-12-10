import type { ServiceDetail } from './siteContent';
import { uploadedImage } from '@velocity-astro/cms-astro';

export function applyServiceContent(service: ServiceDetail, values: Record<string, unknown> | undefined): ServiceDetail {
  const value = (key: string, fallback: string) => typeof values?.[key] === 'string' ? values[key] as string : fallback;
  return {
    ...service,
    eyebrow: value('eyebrow', service.eyebrow),
    hero: { ...service.hero, titlePrefix: value('heroPrefix', service.hero.titlePrefix), titleHighlight: value('heroHighlight', service.hero.titleHighlight), titleSuffix: value('heroSuffix', service.hero.titleSuffix), lead: value('heroLead', service.hero.lead), ctaText: value('heroCta', service.hero.ctaText), image: typeof values?.heroPhoto === 'string' ? uploadedImage(values.heroPhoto)?.url ?? service.hero.image : service.hero.image },
    scenarios: { ...service.scenarios, eyebrow: value('scenarioEyebrow', service.scenarios.eyebrow), title: value('scenarioTitle', service.scenarios.title), subtitle: value('scenarioSubtitle', service.scenarios.subtitle), items: service.scenarios.items.map((item, index) => ({ ...item, title: value(`scenarioTitle${index + 1}`, item.title), desc: value(`scenarioDesc${index + 1}`, item.desc) })) },
    differential: { ...service.differential, quote: value('quote', service.differential.quote), image: typeof values?.storyPhoto === 'string' ? uploadedImage(values.storyPhoto)?.url ?? service.differential.image : service.differential.image },
  };
}

export function applyServiceModules(service: ServiceDetail, values: Record<string, unknown> | undefined): ServiceDetail {
  const value = (key: string, fallback: string) => typeof values?.[key] === 'string' ? values[key] as string : fallback;
  return { ...service, modules: { ...service.modules,
    eyebrow: value('eyebrow', service.modules.eyebrow), title: value('title', service.modules.title), subtitle: value('subtitle', service.modules.subtitle),
    items: service.modules.items.map((item, index) => {
      const n = index + 1;
      return { ...item, title: value(`title${n}`, item.title), subtitle: value(`subtitle${n}`, item.subtitle), desc: value(`desc${n}`, item.desc), deliverables: item.deliverables.map((delivery, d) => value(`delivery${n}x${d + 1}`, delivery)) };
    }),
  } };
}
