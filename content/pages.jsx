import Page_en_home from "./en_home.jsx";
import Page_nl_home from "./nl_home.jsx";
import Page_de_home from "./de_home.jsx";
import Page_en_wedding_floral_design from "./en_wedding_floral_design.jsx";
import Page_nl_bruiloft_decoratie_bloemen from "./nl_bruiloft_decoratie_bloemen.jsx";
import Page_de_hochzeitsfloristik_dekoration from "./de_hochzeitsfloristik_dekoration.jsx";
import Page_en_engagement_decoration from "./en_engagement_decoration.jsx";
import Page_nl_verloving_decoratie from "./nl_verloving_decoratie.jsx";
import Page_de_verlobungsdekoration from "./de_verlobungsdekoration.jsx";
import Page_en_birthday_event_styling from "./en_birthday_event_styling.jsx";
import Page_nl_verjaardag_decoratie from "./nl_verjaardag_decoratie.jsx";
import Page_de_geburtstagsdekoration from "./de_geburtstagsdekoration.jsx";
import Page_en_mehndi_nikah_decoration from "./en_mehndi_nikah_decoration.jsx";
import Page_nl_mehndi_nikah_decoratie from "./nl_mehndi_nikah_decoratie.jsx";
import Page_de_mehndi_nikah_dekoration from "./de_mehndi_nikah_dekoration.jsx";
import Page_en_baby_bridal_shower_styling from "./en_baby_bridal_shower_styling.jsx";
import Page_nl_baby_bridalshower_decoratie from "./nl_baby_bridalshower_decoratie.jsx";
import Page_de_baby_bridal_shower_dekoration from "./de_baby_bridal_shower_dekoration.jsx";
import Page_en_corporate_event_styling from "./en_corporate_event_styling.jsx";
import Page_nl_bedrijfsevent_decoratie from "./nl_bedrijfsevent_decoratie.jsx";
import Page_de_firmenevent_dekoration from "./de_firmenevent_dekoration.jsx";
import StudioPage from "../components/StudioPage.jsx";
export const pages = {
  "/en": Page_en_home,
  "/nl": Page_nl_home,
  "/de": Page_de_home,
  "/en/wedding-floral-design": Page_en_wedding_floral_design,
  "/nl/bruiloft-decoratie-bloemen": Page_nl_bruiloft_decoratie_bloemen,
  "/de/hochzeitsfloristik-dekoration": Page_de_hochzeitsfloristik_dekoration,
  "/en/engagement-decoration": Page_en_engagement_decoration,
  "/nl/verloving-decoratie": Page_nl_verloving_decoratie,
  "/de/verlobungsdekoration": Page_de_verlobungsdekoration,
  "/en/birthday-event-styling": Page_en_birthday_event_styling,
  "/nl/verjaardag-decoratie": Page_nl_verjaardag_decoratie,
  "/de/geburtstagsdekoration": Page_de_geburtstagsdekoration,
  "/en/henna-night-ceremony-decoration": Page_en_mehndi_nikah_decoration,
  "/nl/henna-avond-ceremonie-decoratie": Page_nl_mehndi_nikah_decoratie,
  "/de/henna-abend-trauung-dekoration": Page_de_mehndi_nikah_dekoration,
  "/en/baby-bridal-shower-styling": Page_en_baby_bridal_shower_styling,
  "/nl/baby-bridalshower-decoratie": Page_nl_baby_bridalshower_decoratie,
  "/de/baby-bridal-shower-dekoration": Page_de_baby_bridal_shower_dekoration,
  "/en/corporate-event-styling": Page_en_corporate_event_styling,
  "/nl/bedrijfsevent-decoratie": Page_nl_bedrijfsevent_decoratie,
  "/de/firmenevent-dekoration": Page_de_firmenevent_dekoration,
  "/en/3d-event-design-studio": () => <StudioPage locale="en" />,
  "/nl/3d-event-designstudio": () => <StudioPage locale="nl" />,
  "/de/3d-eventdesign-studio": () => <StudioPage locale="de" />,
};
