import type { SeriesStatus, SeriesType } from '@prisma/client';

import prisma from './index';

const genreNames = [
  'Action',
  'Romance',
  'Fantasy',
  'Isekai',
  'Horror',
  'Slice of Life',
  'Thriller',
  'Comedy',
] as const;

type SampleSeries = {
  slug: string;
  titleEn: string;
  titleOriginal?: string;
  altTitles: string[];
  synopsis: string;
  coverUrl: string;
  bannerUrl: string;
  status: SeriesStatus;
  type: SeriesType;
  releaseYear: number;
  authors: string[];
  artists: string[];
  tags: string[];
  genreNames: string[];
  chapters: Array<{
    number: number;
    title: string;
    pageCount: number;
    pageUrls: string[];
    publishedAt: string;
  }>;
};

const sampleSeries: SampleSeries[] = [
  {
    slug: 'shadow-reclaimer',
    titleEn: 'Shadow Reclaimer',
    titleOriginal: 'Shadow Reclaimer',
    altTitles: ['The Hunter Who Stole the Night'],
    synopsis:
      'After the city gates reopen, a disgraced ranker discovers a relic that lets him reclaim the powers of fallen monsters.',
    coverUrl: 'https://cdn.panels.app/series/shadow-reclaimer/cover.jpg',
    bannerUrl: 'https://cdn.panels.app/series/shadow-reclaimer/banner.jpg',
    status: 'ONGOING',
    type: 'MANHWA',
    releaseYear: 2024,
    authors: ['Min Jae'],
    artists: ['Seo Rin'],
    tags: ['Hunters', 'Dungeon', 'Revenge'],
    genreNames: ['Action', 'Fantasy', 'Thriller'],
    chapters: [
      {
        number: 1,
        title: 'The City Below',
        pageCount: 38,
        pageUrls: [
          'https://cdn.panels.app/series/shadow-reclaimer/ch1/001.jpg',
          'https://cdn.panels.app/series/shadow-reclaimer/ch1/002.jpg',
        ],
        publishedAt: '2025-01-04T00:00:00.000Z',
      },
      {
        number: 2,
        title: 'Borrowed Fangs',
        pageCount: 41,
        pageUrls: [
          'https://cdn.panels.app/series/shadow-reclaimer/ch2/001.jpg',
          'https://cdn.panels.app/series/shadow-reclaimer/ch2/002.jpg',
        ],
        publishedAt: '2025-01-11T00:00:00.000Z',
      },
      {
        number: 3,
        title: 'Ranker Funeral',
        pageCount: 43,
        pageUrls: [
          'https://cdn.panels.app/series/shadow-reclaimer/ch3/001.jpg',
          'https://cdn.panels.app/series/shadow-reclaimer/ch3/002.jpg',
        ],
        publishedAt: '2025-01-18T00:00:00.000Z',
      },
    ],
  },
  {
    slug: 'second-life-villainess-club',
    titleEn: 'Second Life Villainess Club',
    titleOriginal: 'Two Cheers for the Villainess',
    altTitles: ['Villainess After School'],
    synopsis:
      'A burned-out editor wakes up inside the webtoon she rejected and decides the villainess deserves friends, snacks, and a better ending.',
    coverUrl: 'https://cdn.panels.app/series/second-life-villainess-club/cover.jpg',
    bannerUrl:
      'https://cdn.panels.app/series/second-life-villainess-club/banner.jpg',
    status: 'ONGOING',
    type: 'MANHWA',
    releaseYear: 2025,
    authors: ['Yun Sol'],
    artists: ['Hyeon Ju'],
    tags: ['Academy', 'Reincarnation', 'Friendship'],
    genreNames: ['Romance', 'Isekai', 'Comedy', 'Slice of Life'],
    chapters: [
      {
        number: 1,
        title: 'Tea With the Antagonist',
        pageCount: 34,
        pageUrls: [
          'https://cdn.panels.app/series/second-life-villainess-club/ch1/001.jpg',
          'https://cdn.panels.app/series/second-life-villainess-club/ch1/002.jpg',
        ],
        publishedAt: '2025-02-03T00:00:00.000Z',
      },
      {
        number: 2,
        title: 'The Clubroom Coup',
        pageCount: 36,
        pageUrls: [
          'https://cdn.panels.app/series/second-life-villainess-club/ch2/001.jpg',
          'https://cdn.panels.app/series/second-life-villainess-club/ch2/002.jpg',
        ],
        publishedAt: '2025-02-10T00:00:00.000Z',
      },
      {
        number: 3,
        title: 'A Contract for Cupcakes',
        pageCount: 39,
        pageUrls: [
          'https://cdn.panels.app/series/second-life-villainess-club/ch3/001.jpg',
          'https://cdn.panels.app/series/second-life-villainess-club/ch3/002.jpg',
        ],
        publishedAt: '2025-02-17T00:00:00.000Z',
      },
    ],
  },
];

const seedGenres = async () => {
  for (const name of genreNames) {
    await prisma.genre.upsert({
      where: { name },
      update: {},
      create: { name },
    });
  }
};

const seedSeries = async () => {
  const genres = await prisma.genre.findMany();
  const genreIdByName = new Map(genres.map((genre) => [genre.name, genre.id]));
  const getGenreId = (genreName: string) => {
    const genreId = genreIdByName.get(genreName);

    if (!genreId) {
      throw new Error(`Missing genre seed for "${genreName}"`);
    }

    return genreId;
  };

  for (const series of sampleSeries) {
    await prisma.series.upsert({
      where: { slug: series.slug },
      update: {
        titleEn: series.titleEn,
        titleOriginal: series.titleOriginal,
        altTitles: series.altTitles,
        synopsis: series.synopsis,
        coverUrl: series.coverUrl,
        bannerUrl: series.bannerUrl,
        status: series.status,
        type: series.type,
        releaseYear: series.releaseYear,
        authors: series.authors,
        artists: series.artists,
        tags: series.tags,
        chapterCount: series.chapters.length,
        lastUpdatedAt: new Date(
          series.chapters[series.chapters.length - 1].publishedAt,
        ),
        chapters: {
          deleteMany: {},
          create: series.chapters.map((chapter) => ({
            number: chapter.number,
            title: chapter.title,
            pageCount: chapter.pageCount,
            pageUrls: chapter.pageUrls,
            publishedAt: new Date(chapter.publishedAt),
          })),
        },
        seriesGenres: {
          deleteMany: {},
          create: series.genreNames.map((genreName) => ({
            genre: {
              connect: {
                id: getGenreId(genreName),
              },
            },
          })),
        },
      },
      create: {
        slug: series.slug,
        titleEn: series.titleEn,
        titleOriginal: series.titleOriginal,
        altTitles: series.altTitles,
        synopsis: series.synopsis,
        coverUrl: series.coverUrl,
        bannerUrl: series.bannerUrl,
        status: series.status,
        type: series.type,
        releaseYear: series.releaseYear,
        authors: series.authors,
        artists: series.artists,
        tags: series.tags,
        chapterCount: series.chapters.length,
        lastUpdatedAt: new Date(
          series.chapters[series.chapters.length - 1].publishedAt,
        ),
        chapters: {
          create: series.chapters.map((chapter) => ({
            number: chapter.number,
            title: chapter.title,
            pageCount: chapter.pageCount,
            pageUrls: chapter.pageUrls,
            publishedAt: new Date(chapter.publishedAt),
          })),
        },
        seriesGenres: {
          create: series.genreNames.map((genreName) => ({
            genre: {
              connect: {
                id: getGenreId(genreName),
              },
            },
          })),
        },
      },
    });
  }
};

const main = async () => {
  await seedGenres();
  await seedSeries();
  process.stdout.write('Database seeded successfully.\n');
};

main()
  .catch((error: unknown) => {
    const message =
      error instanceof Error ? error.stack ?? error.message : String(error);
    process.stderr.write(`${message}\n`);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
