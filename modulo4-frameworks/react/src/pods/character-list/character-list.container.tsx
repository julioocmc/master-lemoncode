import React from 'react';
import { ErrorMessage, Spinner } from '#common/components';
import { useDebounce } from '#common/hooks';
import { getCharacterPage } from './api';
import { CharacterListComponent } from './character-list.component';
import { mapCharacterPageFromApiToVm } from './character-list.mapper';
import type { Character } from './character-list.vm';
import { CharacterPagination, CharacterSearch } from './components';

interface Props {
  name: string;
  page: number;
  onNameChange: (name: string) => void;
  onPageChange: (page: number) => void;
}

export const CharacterListContainer = (props: Props) => {
  const { name, page, onNameChange, onPageChange } = props;
  const debouncedName = useDebounce(name);

  const [characters, setCharacters] = React.useState<Character[]>([]);
  const [totalPages, setTotalPages] = React.useState(0);
  const [isLoading, setIsLoading] = React.useState(true);
  const [error, setError] = React.useState('');

  React.useEffect(() => {
    let isCancelled = false;
    setIsLoading(true);
    setError('');

    getCharacterPage(debouncedName, page)
      .then((characterPage) => {
        if (isCancelled) return;
        const vm = mapCharacterPageFromApiToVm(characterPage);
        setCharacters(vm.characters);
        setTotalPages(vm.totalPages);
      })
      .catch((error: Error) => {
        if (!isCancelled) setError(error.message);
      })
      .finally(() => {
        if (!isCancelled) setIsLoading(false);
      });

    return () => {
      isCancelled = true;
    };
  }, [debouncedName, page]);

  const renderResults = () => {
    if (isLoading) return <Spinner />;
    if (error) return <ErrorMessage message={error} />;
    return (
      <>
        <CharacterListComponent characters={characters} />
        <CharacterPagination
          page={page}
          totalPages={totalPages}
          onPageChange={onPageChange}
        />
      </>
    );
  };

  return (
    <div className="flex flex-col gap-6">
      <CharacterSearch name={name} onNameChange={onNameChange} />
      {renderResults()}
    </div>
  );
};
