// @ts-check
import starlight from '@astrojs/starlight';
import { defineConfig, passthroughImageService } from 'astro/config';

const googleAnalyticsId = 'G-WPLENDL6C4';

export default defineConfig({
	image: {
		service: passthroughImageService(),
	},
	integrations: [
		starlight({
			title: 'Sandboxed',
			favicon: "favicon.png",
			social: {
				github: 'https://github.com/sboxed/sandboxed',
			},
			head: [
        {
          tag: 'script',
          attrs: {
            src: `https://www.googletagmanager.com/gtag/js?id=${googleAnalyticsId}`,
          },
        },
        {
          tag: 'script',
          content: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());

          gtag('config', '${googleAnalyticsId}');
          `,
        },
      ],
			customCss: [
        './src/styles/custom.css',
      ],
		}),
	],
});
