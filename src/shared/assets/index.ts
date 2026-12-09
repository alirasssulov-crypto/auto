import abc from "./images/abc.png";
import bank from "./images/bank.png";
import bck from "./images/bck.png";
import alfa from "./images/alfa.png";
import ros from "./images/ros.png";
import girlSuit from "./images/girl-suit.png";
import girl from "./images/girl.png";
import girlInBlack from "./images/girl-in-black.png";
import blond from "./images/blond.png";
import lovers from "./images/lovers.png";
import family from "./images/family.png";
import family1 from "./images/family-1.jpg";
import college from "./images/college.png";
import fatherWithKid from "./images/father-with-kid.jpg";
import travelCar from "./images/travel-car.jpg";
import girlWithKey from "./images/girl-with-key.jpg";
import glov from "./images/glov.png";
import para from "./images/para.jpg";
import kias from "./images/kias.jpg";
import twoCamry from "./images/two-camry-6.jpg";
import camry from "./images/camry-6.jpg";
import whiteCamry from "./images/white-camry-6.png";
import blackCamry from "./images/black-camry-6.png";
import corolla from "./images/corolla.png";
import corolla6 from "./images/corolla-6.png";
import whiteCorolla from "./images/white-corolla-6.png";
import redCorolla from "./images/red-corolla-6.jpg";
import interCorolla from "./images/inter-corolla.jpg";
import prius from "./images/prius.png";
import rav4 from "./images/rav-4.png";
import landCruiser from "./images/land-crusers.jpg";
import skoda from "./images/skoda.jpg";
import blackSkoda from "./images/black-skoda.png";
import nordoSkoda from "./images/nordo-grey-skoda.png";
import rio from "./images/rio_new.png";
import newCar from "./images/new.png";


export const base = {
  logo: abc, bank, bck, alfa, ros,
  girlSuit, girl, girlInBlack, blond, lovers, family, family1, college,
  fatherWithKid, travelCar, girlWithKey, glov, para, kias,
  twoCamry, camry, whiteCamry, blackCamry,
  corolla, corolla6, whiteCorolla, redCorolla, interCorolla,
  prius, rav4, landCruiser, skoda, blackSkoda, nordoSkoda, rio, newCar,
} as const;

import { extra } from "./extra";
import { extra2 } from "./extra2";
export const img = { ...base, ...extra, ...extra2 } as const;
export { brandLogos } from "./brands";
export { bodyTypes } from "./extra2";

