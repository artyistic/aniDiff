import { graphql } from "../src/__generated__/gql";
const SEARCH_ANIME = graphql(`
  query searchAnime($search: String, $currPage: Int, $itemsPerPage: Int) {
    Page(page: $currPage, perPage: $itemsPerPage) {
      pageInfo {
        total
        currentPage
        lastPage
        hasNextPage
        perPage
      }
      media(search: $search, type: ANIME, sort: SEARCH_MATCH) {
        ...searchAnimeFragment
      }
    }
  }
`);

const SEARCH_ANIME_FRAGMENT = graphql(`
  fragment searchAnimeFragment on Media {
    id
    title {
      native
      english
    }
    coverImage {
      extraLarge
      large
      medium
      color
    }
  }
`);

export { SEARCH_ANIME, SEARCH_ANIME_FRAGMENT };
