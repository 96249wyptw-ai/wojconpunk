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
    woche: "KW 47 · November 2026",
    artist: "Westside Cowboy",
    title: "„Kick Stones (The Boys)“",
    meta: "LP „It Goes On“ (2026, Island Records) · Indie-Rock aus Manchester",
    note: "Eröffnungs- und Leadsingle der Debüt-LP – rau, lean und bewusst unperfekt. Genau wie ein guter Prozess: klein anfangen, sauber spielen.",
    links: [
      { t: "YouTube", u: "https://www.youtube.com/watch?v=Hdx0uQR_Sro" },
      { t: "Spotify", u: "https://open.spotify.com/track/6qIdkfxjme3OEkdgsA8ANp" },
      { t: "Bandcamp (LP)", u: "https://westsidecowboy.bandcamp.com/album/it-goes-on" }
    ],
    playlist: ""
  }
];
