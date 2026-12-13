import { z } from 'zod';

export const categories = [
  {
    code: '01', slug: 'hugs-of-memories', enTitle: 'Hugs of Memories', thTitle: 'อ้อมกอดแห่งความทรงจำ', symbol: '🧸',
    poem: '“กอดอุ่นในวันเก่า ยังคงเล่าเรื่องวันวาน\nผืนผ้านุ่มที่ผ่านกาล ยังโอบกอดใจไม่เคยจาง”',
    description: 'หมวดหมู่ที่รวบรวมตุ๊กตาและของใช้ที่มีความผูกพันกับเจ้าของ ไม่ว่าจะเป็นตุ๊กตายัดนุ่น ตุ๊กตาที่เรียกกันว่า ‘น้องเน่า’ หมอนข้าง ตุ๊กตาการ์ตูน และตุ๊กตารูปสัตว์ สิ่งของเหล่านี้อาจเป็นเพียงของเล่นธรรมดาสำหรับคนอื่น แต่สำหรับเจ้าของแล้ว อาจเป็นเพื่อนที่อยู่ด้วยกันมาตั้งแต่เด็กและมีความทรงจำร่วมกันมากมาย',
  },
  {
    code: '02', slug: 'tiny-treasures', enTitle: 'Tiny Treasures', thTitle: 'ของล้ำค่าแห่งจิตใจ', symbol: '🤖',
    poem: '“ร่างจิ๋วในกล่องใส คือโลกใหญ่ในจินตนาการ\nจัดวางทุกเรื่องราว ผ่านมือเราในวันเยาว์”',
    description: 'หมวดหมู่ที่รวบรวมตุ๊กตา โมเดล และของสะสมรูปแบบต่าง ๆ เช่น ตุ๊กตาพลาสติก บาร์บี้ บลายธ์ LPS และ LOL รวมถึงของเล่นจากกล่องสุ่ม กันดั้ม และหุ่นยนต์รูปทรงมนุษย์ ซึ่งสะท้อนถึงความสนใจและความชื่นชอบที่แตกต่างกันของแต่ละคน',
  },
  {
    code: '03', slug: 'adventures-in-childhood', enTitle: 'Adventures in Childhood', thTitle: 'ผจญภัยในโลกวัยเยาว์', symbol: '⚽',
    poem: '“เสียงหัวเราะกลางแดดจ้า กับรอยเท้าบนสนามหญ้า\nวิ่งไล่จับกาลเวลา ใต้ท้องฟ้าสีคราม”',
    description: 'หมวดหมู่ที่รวบรวมกิจกรรมและการละเล่นที่เป็นส่วนหนึ่งของชีวิตในวัยเด็ก ทั้งการเล่นกับสัตว์เลี้ยง การวิ่งเล่นในสนามเด็กเล่น การโดดยาง การดีดลูกแก้ว การเล่นไฟเย็น และกิจกรรมกีฬา รวมถึงประสบการณ์ต่าง ๆ ที่เกิดขึ้นระหว่างการเล่นและการใช้เวลาร่วมกับเพื่อน',
  },
  {
    code: '04', slug: 'moods-with-toys', enTitle: 'Moods with Toys', thTitle: 'เรื่องเล่าจากของเล่น', symbol: '🧩',
    poem: '“ตัวต่อทีละชิ้น บิดรูบิคให้ลงตัว\nร้อยลูกปัดรอบตัว เติมสีสันให้ทุกวัน”',
    description: 'หมวดหมู่ที่รวบรวมของเล่นหลากหลายประเภท ทั้งลูกปัด ดอกไม้ รูบิค ตัวต่อ เลโก้ รถบังคับ และโดรน รวมถึงของเล่นที่ต้องอาศัยการประกอบ การประดิษฐ์ หรือการควบคุมด้วยตนเอง สิ่งเหล่านี้ไม่เพียงสร้างความสนุกสนาน แต่ยังเปิดโอกาสให้ได้ใช้ความคิดและจินตนาการผ่านการเล่น',
  },
  {
    code: '05', slug: 'enjoy-the-pixels', enTitle: 'Enjoy the Pixels', thTitle: 'ผ่านเลนส์โลกจำลอง', symbol: '🎮',
    poem: '“หน้าจอสี่เหลี่ยมเล็ก เปิดประตูสู่โลกกว้าง\nพิกเซลที่เรียงร่าง สร้างตำนานไม่รู้ลืม”',
    description: 'หมวดหมู่ที่รวบรวมเกมและประสบการณ์ความบันเทิงผ่านอุปกรณ์อิเล็กทรอนิกส์ ทั้งเกมคอมพิวเตอร์ เกมออนไลน์บนเว็บไซต์ Friv และ Y8 เกม Minecraft เครื่องเล่นเกม และเกมบนโทรศัพท์มือถือ ซึ่งเป็นอีกหนึ่งกิจกรรมที่หลายคนเคยใช้เวลาว่างไปกับการเล่นและแบ่งปันประสบการณ์ร่วมกับผู้อื่น',
  },
  {
    code: '06', slug: 'travel-through-tunes', enTitle: 'Travel Through Tunes', thTitle: 'ท่วงทำนองที่กล่าวขาน', symbol: '📺',
    poem: '“เสียงเพลงและแผ่นฟิล์ม พาใจลอยไปแสนไกล\nการ์ตูนเช้าวันใหม่ ยังคงฉายในความทรงจำ”',
    description: 'หมวดหมู่ที่รวบรวมสื่อบันเทิงที่เคยได้รับความนิยมและเป็นส่วนหนึ่งของวัยเด็ก ไม่ว่าจะเป็นภาพยนตร์ หนัง เพลง แผ่นเพลง การ์ตูน และตัวละครที่ชื่นชอบ รวมถึงผลงานต่าง ๆ ที่เคยติดตามและใช้เวลารับชม สิ่งเหล่านี้สะท้อนให้เห็นถึงความสนใจและความบันเทิงที่เติบโตมาพร้อมกับเรา',
  },
  {
    code: '07', slug: 'soon-to-be-yesterday', enTitle: 'Soon to Be Yesterday', thTitle: 'ก่อนวันวานจะผ่านพ้น', symbol: '👗',
    poem: '“ชุดตัวเก่งเริ่มคับไป รูปใบเก่าเริ่มสีจาง\nวันพรุ่งนี้กำลังมาถึง แต่วันวานยังงดงาม”',
    description: 'หมวดหมู่ที่รวบรวมภาพถ่ายและสิ่งของส่วนตัวที่เกี่ยวข้องกับช่วงวัยเด็ก เช่น รูปถ่ายในอดีต เสื้อผ้าที่เคยสวมใส่ ชุดเจ้าหญิง ชุดไทย ตู้เสื้อผ้า และโต๊ะเครื่องแป้ง รวมถึงเครื่องแต่งกายและของใช้ที่เคยเป็นส่วนหนึ่งในชีวิตประจำวัน เพื่อบันทึกเรื่องราวและย้อนมองการเปลี่ยนแปลงของตัวเราในแต่ละช่วงวัย',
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
  size: short.optional(),
  type: short,
  concept: long,
  imageId,
  portraitId: imageId.optional(),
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
  slides: z.array(z.strictObject({ href: contactUrl.optional(), tag: short, title: short, text: long, imageId, imageAlt: short })).max(30),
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
