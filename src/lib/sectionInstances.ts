/**
 * Adds a short, stable suffix to repeated sections of the same block on one page.
 * The first occurrence keeps the canonical anchors/ids used by the menu; the
 * following ones get `instanceId`, so ids inside forms, FAQs and accordions stay
 * unique when an editor adds the same section more than once.
 */
export type PageSection = {
  id: string;
  block: string;
  [key: string]: unknown;
};

export function sectionInstances<T extends PageSection>(sections: T[]) {
  const seen = new Map<string, number>();
  return sections.map((section) => {
    const occurrence = seen.get(section.block) ?? 0;
    seen.set(section.block, occurrence + 1);
    return { ...section, instanceId: occurrence === 0 ? undefined : section.id.slice(0, 8) };
  });
}

export function instanceSuffix(instanceId?: string) {
  return instanceId ? `-${instanceId}` : '';
}
