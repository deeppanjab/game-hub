import useGenres, { type Genre } from "@/hooks/useGenres";
import getCroppedImageUrl from "@/services/image-url";
import {
  HStack,
  Image,
  List,
  Spinner,
  Button,
  Heading,
} from "@chakra-ui/react";

interface Props {
  selectedGenre: Genre | null; // The actual state value
  onSelectGenre: (genre: Genre) => void; // The function to change it
}
const GameGenres = ({ selectedGenre, onSelectGenre }: Props) => {
  const { data, isLoading, error } = useGenres();
  if (error) return null;
  if (isLoading) return <Spinner />;
  return (
    <>
      <Heading fontSize="2xl" marginBottom={3}>Genre</Heading>
      <List.Root>
        {data.map((genre) => (
          <List.Item key={genre.id} listStyle="none" paddingY="5px">
            <HStack>
              <Image
                boxSize="32px"
                borderRadius={8}
                src={getCroppedImageUrl(genre.image_background)}
                flexShrink={0}
                objectFit="cover"
              />
              <Button
                paddingX={0}
                fontSize="lg"
                variant="plain"
                whiteSpace="normal"
                flexShrink={1}
                minW={0}
                textAlign="left"
                fontWeight={genre.id === selectedGenre?.id ? "bold" : "normal"}
                onClick={() => onSelectGenre(genre)}
              >
                {genre.name}
              </Button>
            </HStack>
          </List.Item>
        ))}
      </List.Root>
    </>
  );
};

export default GameGenres;
