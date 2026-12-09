import React from 'react';

interface SearchContextModel {
  listSearch: string;
  setListSearch: (search: string) => void;
}

const SearchContext = React.createContext<SearchContextModel | null>(null);

export const SearchProvider = (props: React.PropsWithChildren) => {
  const [listSearch, setListSearch] = React.useState('');

  return (
    <SearchContext.Provider value={{ listSearch, setListSearch }}>
      {props.children}
    </SearchContext.Provider>
  );
};

export const useListSearch = () => {
  const context = React.useContext(SearchContext);
  if (!context) {
    throw new Error('useListSearch debe usarse dentro de SearchProvider');
  }
  return context;
};
