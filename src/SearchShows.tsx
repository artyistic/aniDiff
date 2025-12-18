import { useState } from "react";
import { Col, Row, Form, Button, Pagination } from "react-bootstrap";
import { SEARCH_ANIME, SEARCH_ANIME_FRAGMENT } from "./queries";
import { useLazyQuery } from "@apollo/client";
import { Choice } from "./types";
import { DisplayShows } from "./DisplayShows";
import { useFragment } from "./__generated__/fragment-masking";

interface SearchShowsProps {
  setChosen: React.Dispatch<React.SetStateAction<Choice | undefined>>;
}

export const SearchShows = (props: SearchShowsProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [loadSearch, searchResult] = useLazyQuery(SEARCH_ANIME);
  const [page, setPage] = useState(1);
  // const [collapse, setCollapse] = useState(false);

  return (
    <Col>
      <Row>
        <Form
          onSubmit={(event) => {
            event.preventDefault();
            loadSearch({
              variables: {
                search: searchTerm,
                currPage: 1,
                itemsPerPage: 24,
              },
            });
            setPage(1);
          }}
        >
          <Form.Group className="search" controlId="formBasicSearch">
            <Form.Label>Search for anime</Form.Label>
            <Form.Control
              type="text"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.currentTarget.value)}
            />
          </Form.Group>
          <Button type="submit">Submit</Button>
        </Form>
        <div>total: {searchResult.data?.Page?.pageInfo?.total}</div>
        <div>Page: {page}</div>
        {searchResult.data?.Page?.media &&
          searchResult.data.Page.media.map((show) => {
            // i have no choice but to re expose the show data, since id is needed for mapping
            const realShow = useFragment(SEARCH_ANIME_FRAGMENT, show);
            return (
              show &&
              realShow && (
                <DisplayShows
                  key={realShow.id}
                  show={show}
                  setChosen={props.setChosen}
                />
              )
            );
          })}
        <Pagination>
          {page > 1 && (
            <Pagination.Prev
              onClick={() => {
                loadSearch({
                  variables: {
                    search: searchTerm,
                    currPage: page - 1,
                    itemsPerPage: 24,
                  },
                });
                setPage((page) => page - 1);
              }}
            />
          )}
          {searchResult.data?.Page?.pageInfo?.hasNextPage && (
            <Pagination.Next
              onClick={() => {
                loadSearch({
                  variables: {
                    search: searchTerm,
                    currPage: page + 1,
                    itemsPerPage: 24,
                  },
                });
                setPage((page) => page + 1);
              }}
            />
          )}
        </Pagination>
      </Row>
    </Col>
  );
};
