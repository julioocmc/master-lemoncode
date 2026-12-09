import React from 'react';
import { useLocation, useSearchParams } from 'react-router';
import { useListSearch } from '#core/search';
import { CharacterListContainer } from '#pods/character-list';

export const CharacterListScene = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { search } = useLocation();
  const { setListSearch } = useListSearch();

  const name = searchParams.get('name') ?? '';
  const page = Math.max(1, Number(searchParams.get('page')) || 1);

  React.useEffect(() => {
    setListSearch(search);
  }, [search, setListSearch]);

  const updateParams = (name: string, page: number, replace: boolean) => {
    const params = new URLSearchParams();
    if (name) params.set('name', name);
    if (page > 1) params.set('page', String(page));
    setSearchParams(params, { replace });
  };

  return (
    <CharacterListContainer
      name={name}
      page={page}
      onNameChange={(newName) => updateParams(newName, 1, true)}
      onPageChange={(newPage) => updateParams(name, newPage, false)}
    />
  );
};
