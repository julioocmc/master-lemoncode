import { useParams } from 'react-router';
import { ROUTES } from '#core/router';
import { useListSearch } from '#core/search';
import { CharacterDetailContainer } from '#pods/character-detail';

export const CharacterDetailScene = () => {
  const { id } = useParams<{ id: string }>();
  const { listSearch } = useListSearch();

  return (
    <CharacterDetailContainer
      id={id ?? ''}
      backTo={`${ROUTES.CHARACTERS}${listSearch}`}
    />
  );
};
