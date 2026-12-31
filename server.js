const { addonBuilder, serveHTTP } = require("stremio-addon-sdk");
const fs = require("fs");
const path = require("path");

const manifest = JSON.parse(fs.readFileSync(path.join(__dirname, "manifest.json"), "utf8"));
const channels = JSON.parse(fs.readFileSync(path.join(__dirname, "channels.json"), "utf8"));
const streamsConfigPath = path.join(__dirname, "streams.local.json");
const streamsConfig = fs.existsSync(streamsConfigPath)
  ? JSON.parse(fs.readFileSync(streamsConfigPath, "utf8")) : {};

const builder = new addonBuilder(manifest);

function channelMeta(c) {
  return {
    id: c.id, type: "tv", name: c.name,
    poster: c.logo || "https://placehold.co/300x450/171923/ffffff?text=SPORTS",
    description: `${c.country} • ${c.sport} • ${c.access}`,
    genres: [c.region, c.sport],
    links: [{ name: "Official website", category: "official", url: c.official }]
  };
}

builder.defineCatalogHandler(({ type, id, extra = {} }) => {
  if (type !== "tv" || id !== "sports_world") return Promise.resolve({ metas: [] });
  const q = (extra.search || "").toLowerCase();
  const genre = extra.genre;
  const metas = channels
    .filter(c => !genre || c.region === genre || c.country === genre)
    .filter(c => !q || [c.name,c.country,c.region,c.sport].join(" ").toLowerCase().includes(q))
    .map(channelMeta);
  return Promise.resolve({ metas });
});

builder.defineMetaHandler(({ type, id }) => {
  const c = channels.find(x => x.id === id);
  if (type !== "tv" || !c) return Promise.resolve({ meta: null });
  return Promise.resolve({ meta: { ...channelMeta(c), videos: [{ id: c.id, title: "Live stream", released: new Date().toISOString() }] } });
});

builder.defineStreamHandler(({ type, id }) => {
  if (type !== "tv") return Promise.resolve({ streams: [] });
  const entry = streamsConfig[id];
  if (!entry || !entry.url) return Promise.resolve({ streams: [] });
  // Only put a direct stream URL here when you own it or are authorized to redistribute it.
  return Promise.resolve({ streams: [{ name: entry.name || "Authorized live stream", title: entry.title || "Official stream", url: entry.url }] });
});

serveHTTP(builder.getInterface(), { port: process.env.PORT || 7000 });
console.log(`World Sports TV addon listening on port ${process.env.PORT || 7000}`);
