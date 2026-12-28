import { bindings, defineConfig, exports, triggers } from "cf/config";

export default defineConfig({
	worker: {
		name: "powerrh",
		compatibilityDate: "2026-02-24",
		compatibilityFlags: ["nodejs_compat"],
		entrypoint: "./src/worker.ts",
		// Em produção use o plano Workers Paid: o limite de CPU do gratuito não basta.
		triggers: [
			triggers.scheduled({
				schedule: "* * * * *",
			}),
		],
		env: {
			DB: bindings.d1({
				name: "powerrh",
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
