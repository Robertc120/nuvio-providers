// VidSrc Provider pentru Nuvio
// Sursa: vidsrc.to / vidsrc.me

function getStreams(tmdbId, mediaType, season, episode) {
  var baseUrl = "https://vidsrc.to/embed/";
  var embedUrl;

  if (mediaType === "movie") {
    embedUrl = baseUrl + "movie/" + tmdbId;
  } else {
    embedUrl = baseUrl + "tv/" + tmdbId + "/" + season + "/" + episode;
  }

  // Fallback URLs
  var fallbackUrl;
  if (mediaType === "movie") {
    fallbackUrl = "https://vidsrc.me/embed/movie?tmdb=" + tmdbId;
  } else {
    fallbackUrl =
      "https://vidsrc.me/embed/tv?tmdb=" +
      tmdbId +
      "&season=" +
      season +
      "&episode=" +
      episode;
  }

  return fetch("https://vidsrc.to/api/v1/tmdb/" + tmdbId, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      Referer: "https://vidsrc.to/",
    },
  })
    .then(function (response) {
      if (!response.ok) {
        throw new Error("VidSrc API error: " + response.status);
      }
      return response.json();
    })
    .then(function (data) {
      var streams = [];

      // Stream principal
      streams.push({
        name: "VidSrc",
        title: "VidSrc | HD",
        url: embedUrl,
        quality: "HD",
        headers: {
          Referer: "https://vidsrc.to/",
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        },
        supportsExternalPlayer: true,
      });

      // Fallback
      streams.push({
        name: "VidSrc Mirror",
        title: "VidSrc Mirror | HD",
        url: fallbackUrl,
        quality: "HD",
        headers: {
          Referer: "https://vidsrc.me/",
        },
        supportsExternalPlayer: true,
      });

      return streams;
    })
    .catch(function (error) {
      console.error("[VidSrc] Error:", error.message);

      // Returnam stream embed direct daca API-ul pica
      return [
        {
          name: "VidSrc",
          title: "VidSrc | HD",
          url: embedUrl,
          quality: "HD",
          headers: {
            Referer: "https://vidsrc.to/",
          },
          supportsExternalPlayer: true,
        },
      ];
    });
}

module.exports = { getStreams };
