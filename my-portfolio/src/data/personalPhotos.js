/*
 * Personal photos used by the profile cover banner (About section)
 * and the random photo pop-ups.
 *
 * To add a photo: put the file in src/assets/, import it below and add
 * an entry. `focus` is the part of the photo to keep when it is cropped
 * ("x% y%": 50% 30% = centre, upper third).
 */
import tableTennis1 from "../assets/activities/table-tennis-1.jpg";
import tableTennis2 from "../assets/activities/table-tennis-2.jpg";
import tejoma1 from "../assets/tejoma1.jpg";
import tejoma2 from "../assets/tejoma2.jpg";
import intagrit1 from "../assets/intagrit1.jpg";
import qtrams1 from "../assets/experience1.jpeg";
import qtrams2 from "../assets/experience2.jpeg";

export const PERSONAL_PHOTOS = [
  {
    src: tableTennis1,
    alt: "SaiCharan about to serve in a game of table tennis",
    caption: "Serving between sprints",
    focus: "50% 40%",
  },
  {
    src: tejoma1,
    alt: "SaiCharan smiling at a workstation at Tejoma Technologies",
    caption: "Desk days at Tejoma",
    focus: "64% 28%",
  },
  {
    src: qtrams1,
    alt: "SaiCharan smiling in front of the QTrams IT Solutions sign",
    caption: "QTrams days",
    focus: "47% 35%",
  },
  {
    src: intagrit1,
    alt: "SaiCharan smiling in an office chair at IntaGrit Technology",
    caption: "Hello from IntaGrit",
    focus: "57% 35%",
  },
  {
    src: tableTennis2,
    alt: "SaiCharan mid-rally at the table tennis table",
    caption: "Mid-rally reset",
    focus: "45% 45%",
  },
  {
    src: tejoma2,
    alt: "SaiCharan working on a laptop at Tejoma Technologies",
    caption: "Heads-down, shipping code",
    focus: "62% 28%",
  },
  {
    src: qtrams2,
    alt: "SaiCharan holding a QTrams ID card in front of a laptop showing code",
    caption: "Badge, laptop, code",
    focus: "40% 62%",
  },
];

/* Round profile photo on the cover banner */
export const COVER_AVATAR = {
  src: qtrams1,
  alt: "Sai Charan Kottapally",
  focus: "47% 33%",
  zoom: 1.9,
};

export const COVER_QUOTE = "Code is how I think. Building is how I grow.";
