import useData from "./useData";

export interface Genres{
    id: number;
    name: string;
    image_background: string;
}

const Genres = () => useData<Genres>("/genres")

export default Genres;