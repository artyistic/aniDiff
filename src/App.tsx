import { useState } from "react";
import { Container, Row } from "react-bootstrap";
import { Choice } from "./types";
import { SearchShows } from "./SearchShows";
const App = () => {
  const [leftChosen, setLeftChosen] = useState<Choice>();
  const [rightChosen, setRightChosen] = useState<Choice>();

  return (
    <Container fluid>
      <h1>Search shows</h1>
      <Container fluid>
        <Row xs={1} sm={1} md={2} lg={2} xl={2}>
          <div>
            left chosen: name: {leftChosen?.name ?? "not set"}, id:{" "}
            {(leftChosen?.id ?? -1).toString()}
          </div>
          <div>
            right chosen: name: {rightChosen?.name ?? "not set"}, id:{" "}
            {(rightChosen?.id ?? -1).toString()}
          </div>
        </Row>
      </Container>

      <Container fluid>
        <Row xs={1} sm={1} md={2} lg={2} xl={2}>
          <SearchShows setChosen={setLeftChosen}></SearchShows>
          <SearchShows setChosen={setRightChosen}></SearchShows>
        </Row>
      </Container>
    </Container>
  );
};

export default App;
