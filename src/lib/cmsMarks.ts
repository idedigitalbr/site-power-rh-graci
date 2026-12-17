import {
  fieldMark as velocityFieldMark,
  isEditorPreview,
  partMark as velocityPartMark,
  sectionMark as velocitySectionMark,
  type PageMark,
} from '@velocity-astro/cms-astro';

type MarkPath = string | number;

// Velocity returns one shared, frozen empty object for public pages. Astro may
// add a scoped CSS class to spread attributes, so use a fresh object outside
// the editor preview and keep Velocity's marks only for an authenticated preview.
export const fieldMark = (...path: MarkPath[]): PageMark =>
  isEditorPreview() ? velocityFieldMark(...path) : {};

export const partMark = (parts: Readonly<Record<string, unknown>>): PageMark =>
  isEditorPreview() ? velocityPartMark(parts) : {};

export const sectionMark = (id: string, data?: unknown): PageMark =>
  isEditorPreview() ? velocitySectionMark(id, data) : {};
