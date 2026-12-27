// サイト全体で使う名前とURLの組み立て
export const SITE_NAME = '豊の国・大分 郷土史';

/** 記事ページの <title>（「記事名 — サイト名」） */
export const articleTitle = (title: string) => `${title} — ${SITE_NAME}`;

/** 記事ページのサイト内パス */
export const articlePath = (type: 'area' | 'theme', id: string) => `/${type}/${id}/`;
