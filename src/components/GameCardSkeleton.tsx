import { Card, CardBody, Skeleton, SkeletonText } from "@chakra-ui/react";

const GameCardSkelton = () => {
  return (
    <>
      <Card.Root width='360px'>
        <Skeleton height='250px'/>
        <Card.Body >
          <CardBody height='100px'>
            <SkeletonText/>
          </CardBody>
        </Card.Body>
      </Card.Root>
    </>
  );
};

export default GameCardSkelton;
