import { Col, Card } from "react-bootstrap";
import { Choice } from "./types";
import { FragmentType, useFragment } from "./__generated__/fragment-masking";
import { SEARCH_ANIME_FRAGMENT } from "./queries";

interface DisplayShowsProps {
  show: FragmentType<typeof SEARCH_ANIME_FRAGMENT>;
  setChosen: React.Dispatch<React.SetStateAction<Choice | undefined>>;
}

export const DisplayShows = (props: DisplayShowsProps) => {
  const show = useFragment(SEARCH_ANIME_FRAGMENT, props.show);
  return (
    <>
      <Col key={show.id} xs={12} sm={12} md={6} lg={2} xl={2}>
        <Card
          onClick={() =>
            props.setChosen({
              name: show?.title?.english ?? show?.title?.native ?? "",
              id: show.id,
            })
          }
        >
          {show?.coverImage?.large && (
            <Card.Img
              style={{ aspectRatio: "1/1.5" }}
              src={show.coverImage.large}
            />
          )}
          <Card.Text>{show?.title?.english || show?.title?.native}</Card.Text>
        </Card>
      </Col>
    </>
  );
};
