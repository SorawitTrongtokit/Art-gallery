import type { Home } from './catalog';

export type HomePage = Omit<Home, 'slides'> & {
  slides: (Home['slides'][number] & { placeholderImage?: string; href?: string })[];
};

const highlights = [
  { title: 'Inner Child 2569', image: '/exhibition-banner.webp', href: '/room' },
  { title: 'รายละเอียดงาน', image: '/highlights/details.webp' },
  { title: '33 ผลงานนักเรียน', image: '/highlights/artworks.webp' },
  { title: 'Facebook และ Instagram', image: '/highlights/social.webp', href: '#contact' },
  {
    title: 'ของที่ระลึกและแบบฟอร์มสั่งซื้อ', image: '/highlights/souvenirs.webp',
    href: 'https://docs.google.com/forms/d/e/1FAIpQLSfNS3SP5wrRTtPW98l33C3mB2f2ztGhf_A_3iD8eFEmX6A8sg/viewform',
  },
  { title: 'บูธ 1 · Toon Tone', image: '/highlights/toon-tone.webp' },
  { title: 'บูธ 2 · เสกสีสัน ปั้นจินตนาการ', image: '/highlights/color.webp' },
  { title: 'บูธ 3 · สาดทรายสร้างสรรค์', image: '/highlights/sand.webp' },
  { title: 'บูธ 4', image: '/highlights/booth-4.webp' },
  { title: 'Personality Quiz', image: '/highlights/quiz.webp', href: '/personality' },
];

export const defaultHome: Home = {
  storyTitle: 'เกี่ยวกับนิทรรศการ (About the Exhibition)',
  storyIntro: 'Inner Child เป็นนิทรรศการออนไลน์ในรูปแบบเว็บไซต์ที่รวบรวมผลงานของนักเรียนโรงเรียนวิทยาศาสตร์จุฬาภรณราชวิทยาลัย พิษณุโลก ผ่านสิ่งของ เรื่องราว และความทรงจำในวัยเด็กที่เป็นประสบการณ์ของนักเรียนแต่ละคน ไม่ว่าจะเป็นตุ๊กตา ของเล่น เกม เพลง ภาพยนตร์ หรือภาพถ่ายในอดีต เพื่อชวนผู้เข้าชมย้อนกลับไปสำรวจความทรงจำและสิ่งที่เคยมีความหมายต่อตนเอง พร้อมค้นพบเรื่องราวเบื้องหลังสิ่งของเหล่านั้นที่อาจยังคงมีความหมายมาจนถึงปัจจุบัน',
  steps: [{
    title: 'แนวคิดของนิทรรศการ (Concept)',
    text: 'วัยเด็กเต็มไปด้วยการเรียนรู้ จินตนาการ และประสบการณ์ที่หล่อหลอมให้เราเติบโตเป็นตัวเองในวันนี้ แม้เวลาจะผ่านไปและหลายสิ่งเปลี่ยนแปลงตามการเติบโต แต่สิ่งของบางชิ้นยังคงเก็บเรื่องราว ความรู้สึก และความผูกพันที่มีคุณค่าไว้ Inner Child จึงเกิดขึ้นเพื่อพาทุกคนกลับไปสำรวจตัวตนในวันวาน ผ่านสิ่งของและความทรงจำที่ครั้งหนึ่งเคยเป็นส่วนสำคัญในชีวิต พร้อมชวนให้มองย้อนกลับไปว่า ความสุข ความชอบ และความฝันในวัยเด็กมีส่วนหล่อหลอมให้เราเป็นใครในวันนี้อย่างไร',
  }],
  contactTitle: 'ติดต่อผู้จัดงาน',
  contactText: 'งานนิทรรศการศิลปะ ชั้นมัธยมศึกษาปีที่ 6 ปีการศึกษา 2569',
  contacts: [
    { label: '@29twoninebyebyework.official', url: 'https://www.instagram.com/29twoninebyebyework.official/' },
    { label: 'PCSHSPL’s Art Gallery', url: 'https://www.facebook.com/PCSHSPLartgallery/' },
  ],
  slides: highlights.map(({ title }) => ({ tag: '', title, text: '', imageId: null, imageAlt: title })),
};

export function withHighlights(home: Home): HomePage {
  return {
    ...home,
    slides: home.slides.map(slide => {
      if (/^personality test$/i.test(slide.title.trim())) {
        slide = { ...slide, title: 'Personality Quiz', imageAlt: slide.imageAlt.replace(/personality test/i, 'Personality Quiz') };
      }
      const match = highlights.find(item => item.title === slide.title);
      return match ? { ...slide, placeholderImage: match.image, href: slide.href || match.href } : slide;
    }),
  };
}
export const defaultHomePage = withHighlights(defaultHome);
