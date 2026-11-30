import { getCollection } from 'astro:content';
import rss from '@astrojs/rss';
import { SITE_DESCRIPTION, SITE_TITLE } from '../consts';

export async function GET(context) {
	const posts = (await getCollection('blog'))
		.filter((post) => post.data.status === 'published')
		.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site: context.site,
		customData: `<language>es</language><image><url>${new URL('/brand/rss-channel-image-144x144.png', context.site)}</url><title>${SITE_TITLE}</title><link>${context.site}</link></image>`,
		items: posts.map((post) => ({
			title: post.data.title,
			description: post.data.description,
			pubDate: post.data.pubDate,
			link: `/${post.data.lang || 'es'}/blog/${post.id}/`,
		})),
	});
}
