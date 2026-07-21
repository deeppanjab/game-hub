import type { Game } from "@/hooks/useGames";
import { Card, CardBody, Heading, HStack, Image } from "@chakra-ui/react";
import PlatformList from "./PlatformList";
import CriticScore from "./CriticScore";
import getCroppedImageUrl from "@/services/image-url";
import Emoji from "./Emoji";

interface Props {
  game: Game;
}

const GameCard = ({ game }: Props) => {
  return (
    <Card.Root >
      <Image src={getCroppedImageUrl(game.background_image)} />
      <Card.Body padding='10px'>
        <CardBody padding='10px'>
          <HStack justifyContent="space-between">
            <PlatformList platforms={game.platforms.map((p) => p.platform)} />
            <CriticScore score={game.metacritic} />
          </HStack>
        </CardBody>
        <Card.Header padding='10px'>
          <Heading fontSize="2xl">{game.name} <Emoji rating={game.rating_top}/></Heading>
        </Card.Header>
      </Card.Body>
    </Card.Root>
  );
};

export default GameCard;
