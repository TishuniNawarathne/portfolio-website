/**
 * BrandMark Component
 * Renders the official company logos saved in /public for Net Lanka Group
 * and its subsidiary companies (NetIT Technology, Net Lanka Travels,
 * Net Media Hub, and Net Lanka Group Business Advisory).
 *
 * @param {object} props
 * @param {"netlanka" | "netit" | "travels" | "media" | "advisory"} props.brand
 * @param {string} [props.className] - Container dimensions and optional utility classes.
 * @param {string} [props.imgPadding="p-1.5"] - Inner padding around the logo image.
 */
const BRAND_LOGO_MAP = {
  netlanka: {
    src: "/netlankagroup.png",
    alt: "Net Lanka Group (Pvt) Ltd Logo",
  },
  netit: {
    src: "/netitlogoo.webp",
    alt: "NetIT Technology Logo",
  },
  travels: {
    src: "/netlankatravels.webp",
    alt: "Net Lanka Travels Logo",
  },
  media: {
    src: "/netmedialogo.webp",
    alt: "Net Media Hub Logo",
  },
  advisory: {
    src: "/netlankagroup.png",
    alt: "Net Lanka Group Business Advisory Logo",
  },
};

export default function BrandMark({
  brand = "netlanka",
  className = "w-12 h-12",
  imgPadding = "p-1.5",
}) {
  const logo = BRAND_LOGO_MAP[brand] || BRAND_LOGO_MAP.netlanka;

  return (
    <div
      className={`${className} rounded-xl bg-white border border-[#E6DFD5] flex items-center justify-center overflow-hidden shrink-0`}
    >
      <img
        src={logo.src}
        alt={logo.alt}
        className={`w-full h-full object-contain ${imgPadding}`}
      />
    </div>
  );
}
