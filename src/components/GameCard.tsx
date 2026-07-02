import type { Game } from "@/hooks/useGames";
import { Card, CardBody, Heading, Image } from "@chakra-ui/react";
import PlatformList from "./PlatformList";

interface Props {
  game: Game;
}

const GameCard = ({ game }: Props) => {
  return (
    <Card.Root borderRadius={10} overflow="hidden">
      <Image src={game.background_image} />
      <Card.Body>
        <Card.Header>
          <Heading fontSize="2xl">{game.name}</Heading>
        </Card.Header>
        <CardBody>
          <PlatformList platforms={game.platforms.map((p) => p.platform)} />
        </CardBody>
      </Card.Body>
    </Card.Root>
  );
};

export default GameCard;
