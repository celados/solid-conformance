import { harness, ignore, rules, solid } from '@celados/harness'
import { defineConfig } from 'vite-plus'

export default defineConfig({
	...harness(
		// Only the shared infrastructure is Solid code we maintain. Track cases
		// are probes: they write the documented patterns, and deliberately the
		// mistaken ones, to observe Solid's behavior.
		solid({ files: ['harness/**'] }),
		rules({
			files: ['harness/**', 'tracks/**'],
			rules: {
				'jsx-a11y/alt-text': 'off',
				'jsx-a11y/anchor-is-valid': 'off',
				'jsx-a11y/html-has-lang': 'off',
				'jsx-a11y/iframe-has-title': 'off',
			},
			reason:
				'test components here are deliberate probes of Solid behavior and fixtures render no real page',
		}),
		ignore(
			// Findings, evidence and report repros are minimal failing programs,
			// each constructed to show a discrepancy: lint would "fix" the repro.
			'findings/**',
			'evidence/**',
			// Agent run prompts and receipts.
			'.orchestration/**',
			'report/**',
			// Locked upstream snapshots and build output.
			'.upstream/**',
			'.scratch/**',
			'.build/**',
			'artifacts/**',
		),
	),
	run: { cache: true },
})
