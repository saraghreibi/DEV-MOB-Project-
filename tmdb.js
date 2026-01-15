const API_KEY = "8c6482e295270d3daf2f971eff1fef78";
const BASE_URL = "https://api.themoviedb.org/3";
const IMG = "https://image.tmdb.org/t/p/w500";

const mapItem = (item) => ({
  id: item.id,
  title: item.title || item.name,
  poster: item.poster_path
    ? IMG + item.poster_path
    : "https://via.placeholder.com/500x750?text=No+Image",
  overview: item.overview,
  release_date: item.release_date || item.first_air_date,
  vote_average: item.vote_average,
});

/* MOVIES */
export const movie = {
  nowPlaying: async () =>
    (await fetch(
      `${BASE_URL}/movie/now_playing?api_key=${API_KEY}&language=en-US`
    ))
      .json()
      .then((r) => r.results.map(mapItem)),

  popular: async () =>
    (await fetch(
      `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US`
    ))
      .json()
      .then((r) => r.results.map(mapItem)),

  topRated: async () =>
    (await fetch(
      `${BASE_URL}/movie/top_rated?api_key=${API_KEY}&language=en-US`
    ))
      .json()
      .then((r) => r.results.map(mapItem)),

  upcoming: async () =>
    (await fetch(
      `${BASE_URL}/movie/upcoming?api_key=${API_KEY}&language=en-US`
    ))
      .json()
      .then((r) => r.results.map(mapItem)),
};

/* TV SHOWS */
export const tv = {
  nowPlaying: async () =>
    (await fetch(
      `${BASE_URL}/tv/airing_today?api_key=${API_KEY}&language=en-US`
    ))
      .json()
      .then((r) => r.results.map(mapItem)),

  popular: async () =>
    (await fetch(
      `${BASE_URL}/tv/popular?api_key=${API_KEY}&language=en-US`
    ))
      .json()
      .then((r) => r.results.map(mapItem)),

  topRated: async () =>
    (await fetch(
      `${BASE_URL}/tv/top_rated?api_key=${API_KEY}&language=en-US`
    ))
      .json()
      .then((r) => r.results.map(mapItem)),

  upcoming: async () =>
    (await fetch(
      `${BASE_URL}/tv/on_the_air?api_key=${API_KEY}&language=en-US`
    ))
      .json()
      .then((r) => r.results.map(mapItem)),
};

/* SEARCH (Optional) */
export const search = {
  multiSearch: async (query) =>
    (await fetch(
      `${BASE_URL}/search/multi?api_key=${API_KEY}&query=${encodeURIComponent(
        query
      )}&language=en-US`
    ))
      .json()
      .then((r) =>
        r.results.map(mapItem).filter((item) => item.poster)
      ),
};
