import { bindings, defineConfig, exports, triggers } from "cf/config";

const approvedDatabaseId = process.env.POWERRH_D1_DATABASE_ID?.trim();

export default defineConfig({
	worker: {
		name: "powerrh",
		compatibilityDate: "2026-02-24",
		compatibilityFlags: ["nodejs_compat"],
		entrypoint: "./src/worker.ts",
		// Só o endereço oficial: sem workers.dev e sem URLs de prévia.
		domains: ["powerrh.appide.site"],
		workersDev: false,
		previewUrls: false,
		// Plano gratuito: limite de 10 ms de CPU por requisição. Se aparecer "Error 1102", use o Workers Paid.
		triggers: [
			triggers.scheduled({
				schedule: "* * * * *",
			}),
		],
		env: {
			DB: bindings.d1({
				name: "powerrh",
				...(approvedDatabaseId ? { id: approvedDatabaseId } : {}),
			}),
			// Sessões de login do painel (KV grátis: ao passar do limite, para; não cobra).
			SESSION: bindings.kv({
				id: "6c590f3e986543eba575d54f2d18223d",
			}),
			MEDIA: bindings.r2({
				name: "powerrh-media",
			}),
			EMDASH_ROOMS: bindings.durableObject({
				worker: "powerrh",
				exportName: "EmDashRoom",
			}),
		},
		exports: {
			EmDashRoom: exports.durableObject({
				storage: "sqlite",
			}),
		},
	},
});
