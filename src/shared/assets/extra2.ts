import office from "./images/office.jpg";
import mazerrati from "./images/mazerrati.jpg";
import redVolk from "./images/red-volk.jpg";
import ladaSedan from "./images/lada-sedan.jpg";
import nissan from "./images/nissan.jpg";
import starex from "./images/starex.jpg";
import beautifulGirl from "./images/beatiful-girl.png";
import blackSkodaPhoto from "./images/black-skoda-photo.jpg";
import volkswagen from "./images/volkswagen.jpg";
import corolla5 from "./images/corolla-5.png";
import jeepToyota from "./images/jeep-toyota.jpg";
import redKia from "./images/red-kia.png";
import sedan from "./images/sedan.jpg";
import hetchback from "./images/hetchback.jpg";
import liftback from "./images/liftback.jpg";
import universal from "./images/universal.jpg";
import suv from "./images/suv.jpg";
import crossover from "./images/crossover.jpg";
import miniven from "./images/miniven.jpg";
import pickup from "./images/pickup.jpg";
import furgon from "./images/furgon.jpg";

export const extra2 = {
  office, mazerrati, redVolk, ladaSedan, nissan, starex, beautifulGirl,
  blackSkodaPhoto, volkswagen, corolla5, jeepToyota, redKia,
};

export const bodyTypes = [
  { name: "Седан", image: sedan }, { name: "Хэтчбек", image: hetchback },
  { name: "Лифтбек", image: liftback }, { name: "Универсал", image: universal },
  { name: "Внедорожник", image: suv }, { name: "Кроссовер", image: crossover },
  { name: "Минивэн", image: miniven }, { name: "Пикап", image: pickup },
  { name: "Фургон", image: furgon },
] as const;
