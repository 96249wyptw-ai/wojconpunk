/* ============================================================
   WOJcon MUSIKTIPPS – die Rotation (ca. 5 Songs)

   Bei jedem Seitenaufruf zeigt die Website zufällig einen Song
   aus dieser Liste. Mit den Pfeilen kann man weiterblättern.

   PFLEGEN: Nur diese eine Datei ändern und hochladen
   (IONOS-Dateimanager oder direkt auf GitHub bearbeiten).
   Die restliche Website bleibt unberührt.

   Ein Song = ein Block in geschweiften Klammern, durch Komma
   getrennt. Alles in "Anführungszeichen". Vorlage:

   {
     woche: "",          // optional, z. B. "KW 49 · Dezember 2026" – leer lassen = kein Etikett
     artist: "…",
     title: "„…“",
     meta: "LP/Single … · Label · Genre",
     note: "kurzer Kommentar …",
     links: [ { t: "Spotify", u: "https://open.spotify.com/…" },
              { t: "YouTube", u: "https://www.youtube.com/…" } ],
     playlist: ""        // optional: öffentliche Spotify-Playlist -> Button
   },
   ============================================================ */
var MUSIKTIPPS = [
  {
    woche: "",
    artist: "Brooke Combe",
    title: "„How Can I Tell You? (To Love Me More)“",
    meta: "Single (2025)",
    note: "",
    links: [ { t: "Spotify", u: "https://open.spotify.com/search/Brooke%20Combe%20How%20Can%20I%20Tell%20You%3F%20%28To%20Love%20Me%20More%29" } ],
    playlist: ""
  },
  {
    woche: "",
    artist: "USERS",
    title: "„Pigs on Horses“",
    meta: "LP „Welcome to Civilisation“ (2026)",
    note: "",
    links: [ { t: "Spotify", u: "https://open.spotify.com/search/USERS%20Pigs%20on%20Horses" } ],
    playlist: ""
  },
  {
    woche: "",
    artist: "My First Time",
    title: "„Every Version Of You“",
    meta: "Single (2026)",
    note: "",
    links: [ { t: "Spotify", u: "https://open.spotify.com/search/My%20First%20Time%20Every%20Version%20Of%20You" } ],
    playlist: ""
  },
  {
    woche: "",
    artist: "Leto.",
    title: "„Zucken“",
    meta: "Single (2026)",
    note: "",
    links: [ { t: "Spotify", u: "https://open.spotify.com/search/Leto.%20Zucken" } ],
    playlist: ""
  },
  {
    woche: "",
    artist: "Ciara Lea",
    title: "„FEEL IT“",
    meta: "Single (2023)",
    note: "",
    links: [ { t: "Spotify", u: "https://open.spotify.com/search/Ciara%20Lea%20FEEL%20IT" } ],
    playlist: ""
  }
];
