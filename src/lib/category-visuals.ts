import type { ImageMetadata } from 'astro';
import type { CategoryCode } from './catalog';
import plushIcon from '../../images/category-icons/01-plush.webp';
import modelsIcon from '../../images/category-icons/02-models.webp';
import playIcon from '../../images/category-icons/03-play.webp';
import toysIcon from '../../images/category-icons/04-toys.webp';
import gamesIcon from '../../images/category-icons/05-games.webp';
import filmsIcon from '../../images/category-icons/06-films.webp';
import memoriesIcon from '../../images/category-icons/07-memories.webp';
import plushObject from '../../images/room-hotspots/01-plush.webp';
import modelsObject from '../../images/room-hotspots/02-models.webp';
import playObject from '../../images/room-hotspots/03-play.webp';
import toysObject from '../../images/room-hotspots/04-toys.webp';
import gamesObject from '../../images/room-hotspots/05-games.webp';
import filmsObject from '../../images/room-hotspots/06-films.webp';
import memoriesObject from '../../images/room-hotspots/07-memories.webp';

export const categoryVisuals = {
  '01': { icon: plushIcon, roomObject: plushObject },
  '02': { icon: modelsIcon, roomObject: modelsObject },
  '03': { icon: playIcon, roomObject: playObject },
  '04': { icon: toysIcon, roomObject: toysObject },
  '05': { icon: gamesIcon, roomObject: gamesObject },
  '06': { icon: filmsIcon, roomObject: filmsObject },
  '07': { icon: memoriesIcon, roomObject: memoriesObject },
} satisfies Record<CategoryCode, { icon: ImageMetadata; roomObject: ImageMetadata }>;
