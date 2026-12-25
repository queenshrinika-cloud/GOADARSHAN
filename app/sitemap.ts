import type {MetadataRoute} from 'next';
import {tours} from './data';
import {siteUrl} from './site';
export default function sitemap():MetadataRoute.Sitemap{return [{url:siteUrl+'/',changeFrequency:'weekly',priority:1},...tours.map(t=>({url:siteUrl+'/'+t.slug,changeFrequency:'monthly' as const,priority:0.8}))]}
