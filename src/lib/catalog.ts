import { z } from 'zod';

export const categories = [
  {
    code: '01', slug: 'hugs-of-memories', enTitle: 'Hugs of Memories', thTitle: 'น้องเน่า', symbol: '🧸',
    poem: '“กอดอุ่นในวันเก่า ยังคงเล่าเรื่องวันวาน\nผืนผ้านุ่มที่ผ่านกาล ยังโอบกอดใจไม่เคยจาง”',
    description: 'หมวดหมู่ที่รวบรวมความทรงจำจากตุ๊กตายัดนุ่น น้องเน่า หมอนข้าง ตุ๊กตาการ์ตูน และตุ๊กตารูปสัตว์ ที่เคยเป็นเพื่อนคู่ใจในวัยเด็ก',
  },
  {
    code: '02', slug: 'tiny-treasures', enTitle: 'Tiny Treasures', thTitle: 'ตุ๊กตาโมเดล', symbol: '🤖',
    poem: '“ร่างจิ๋วในกล่องใส คือโลกใหญ่ในจินตนาการ\nจัดวางทุกเรื่องราว ผ่านมือเราในวันเยาว์”',
    description: 'เรื่องราวจากตุ๊กตาพลาสติก โมเดล บาร์บี้ บลายธ์ LPS LOL กล่องจุ่ม กันดั้ม และหุ่นยนต์ Humanoid ที่เคยสร้างโลกใบเล็กให้มีชีวิต',
  },
  {
    code: '03', slug: 'adventures-in-childhood', enTitle: 'Adventures in Childhood', thTitle: 'การละเล่น', symbol: '⚽',
    poem: '“เสียงหัวเราะกลางแดดจ้า กับรอยเท้าบนสนามหญ้า\nวิ่งไล่จับกาลเวลา ใต้ท้องฟ้าสีคราม”',
    description: 'ความสนุกแบบ Physical นอกห้องสี่เหลี่ยม เช่น สัตว์เลี้ยง สนามเด็กเล่น โดดยาง ดีดลูกแก้ว ไฟเย็น และกีฬาหลังเลิกเรียน',
  },
  {
    code: '04', slug: 'moods-with-toys', enTitle: 'Moods with Toys', thTitle: 'ของเล่น', symbol: '🧩',
    poem: '“ตัวต่อทีละชิ้น บิดรูบิคให้ลงตัว\nร้อยลูกปัดรอบตัว เติมสีสันให้ทุกวัน”',
    description: 'รวมสารพัดของเล่นทุกชนิด ทั้งลูกปัด ดอกไม้ รูบิค ตัวต่อ เลโก้ รถบังคับ และโดรน ที่ช่วยฝึกคิดสร้างสรรค์และสร้างรอยยิ้ม',
  },
  {
    code: '05', slug: 'enjoy-the-pixels', enTitle: 'Enjoy the Pixels', thTitle: 'เกม', symbol: '🎮',
    poem: '“หน้าจอสี่เหลี่ยมเล็ก เปิดประตูสู่โลกกว้าง\nพิกเซลที่เรียงร่าง สร้างตำนานไม่รู้ลืม”',
    description: 'ความทรงจำหน้าจอคอม เกม เครื่องเล่น Friv, Y8, Minecraft และเกมมือถือที่เคยใช้เวลาสนุกไปกับเพื่อนหลังเลิกเรียน',
  },
  {
    code: '06', slug: 'travel-through-tunes', enTitle: 'Travel Through Tunes', thTitle: 'หนัง', symbol: '📺',
    poem: '“เสียงเพลงและแผ่นฟิล์ม พาใจลอยไปแสนไกล\nการ์ตูนเช้าวันใหม่ ยังคงฉายในความทรงจำ”',
    description: 'โลกแห่งจินตนาการจากภาพยนตร์ หนัง เพลง แผ่นซีดี การ์ตูนเช้าวันเสาร์ และตัวละครโปรดที่หล่อหลอมตัวตนของเรา',
  },
  {
    code: '07', slug: 'soon-to-be-yesterday', enTitle: 'Soon to Be Yesterday', thTitle: 'ภาพวัยเด็ก/ ชุดเด็ก', symbol: '👗',
    poem: '“ชุดตัวเก่งเริ่มคับไป รูปใบเก่าเริ่มสีจาง\nวันพรุ่งนี้กำลังมาถึง แต่วันวานยังงดงาม”',
    description: 'ร่องรอยการเติบโตผ่านรูปวัยเด็ก การแต่งตัว ตู้เสื้อผ้า เสื้อผ้าวัยเด็ก โต๊ะเครื่องแป้ง ชุดเจ้าหญิง และชุดไทยตอนเด็ก',
  },
] as const;

export const categoryCode = z.enum(['01', '02', '03', '04', '05', '06', '07']);
export const workCode = z.string().trim().toUpperCase().regex(/^[A-Z0-9][A-Z0-9-]{0,39}$/, 'ใช้ตัวอักษรอังกฤษ ตัวเลข หรือขีดกลาง');
const short = z.string().trim().max(240);
const long = z.string().trim().max(12000);
const imageId = z.uuid().nullable();

export const artworkSchema = z.strictObject({
  categoryCode,
  title: short,
  artist: short,
  technique: short,
  type: short,
  concept: long,
  imageId,
  imageAlt: short,
});
export const categorySchema = z.strictObject({
  enTitle: short,
  thTitle: short,
  symbol: z.string().trim().max(24),
  description: long,
  poem: long,
});

export const contactUrl = z.string().trim().max(1000).refine((value) => {
  if (!value) return true;
  try {
    return ['https:', 'mailto:'].includes(new URL(value).protocol);
  } catch {
    return false;
  }
}, 'ใช้ลิงก์ HTTPS หรือ mailto:');

export const homeSchema = z.strictObject({
  storyTitle: short,
  storyIntro: long,
  steps: z.array(z.strictObject({ title: short, text: long })).max(16),
  contactTitle: short,
  contactText: long,
  contacts: z.array(z.strictObject({ label: short, url: contactUrl })).max(16),
  slides: z.array(z.strictObject({ tag: short, title: short, text: long, imageId, imageAlt: short })).max(30),
});

export const revisionId = z.uuid().nullable();
const identity = { expected: revisionId };
export const draftSchema = z.discriminatedUnion('kind', [
  z.strictObject({ ...identity, kind: z.literal('artwork'), key: workCode, data: artworkSchema }),
  z.strictObject({ ...identity, kind: z.literal('category'), key: categoryCode, data: categorySchema }),
  z.strictObject({ ...identity, kind: z.literal('home'), key: z.literal('home'), data: homeSchema }),
]);

export type Draft = z.infer<typeof draftSchema>;
export type Artwork = z.infer<typeof artworkSchema>;
export type Category = z.infer<typeof categorySchema>;
export type CategoryCode = z.infer<typeof categoryCode>;
export type Home = z.infer<typeof homeSchema>;
export type Kind = Draft['kind'];
export type Content = Draft['data'];
export type Saved<T> = { id: string; key: string; data: T };
export type CategoryPage = Category & { code: CategoryCode; slug: string };

export const emptyArtwork: Artwork = {
  categoryCode: '01', title: '', artist: '', technique: '', type: '', concept: '', imageId: null, imageAlt: '',
};

export function categoryPages(overrides: Saved<Category>[]): CategoryPage[] {
  const byCode = new Map(overrides.map((revision) => [revision.key, revision.data]));
  return categories.map(({ code, slug, ...defaults }) => ({
    ...(byCode.get(code) ?? defaults),
    code,
    slug,
  }));
}

export function pathForLegacyCategory(value: string | null): string {
  const category = categories[Number.parseInt(value ?? '', 10) - 1] ?? categories[0];
  return '/gallery/' + category.slug;
}

export function missingArtworkFields(artwork: Artwork): string[] {
  return [
    ...(!artwork.title ? ['ชื่อผลงาน'] : []),
    ...(!artwork.artist ? ['ผู้สร้าง'] : []),
    ...(!artwork.imageId ? ['รูปผลงาน'] : []),
  ];
}

export function imagePath(id: string, size: 'thumb' | 'display', preview = false): string {
  return (preview ? '/admin/image/' : '/media/') + id + '/' + size;
}
