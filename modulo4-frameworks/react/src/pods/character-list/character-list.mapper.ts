import type * as apiModel from './api';
import type * as viewModel from './character-list.vm';

const mapCharacterFromApiToVm = (
  character: apiModel.CharacterApiModel,
): viewModel.Character => ({
  id: character.id,
  name: character.name,
  status: character.status,
  species: character.species,
  image: character.image,
});

export const mapCharacterPageFromApiToVm = (
  characterPage: apiModel.CharacterPageApiModel,
): viewModel.CharacterPage => ({
  characters: characterPage.results
    ? characterPage.results.map(mapCharacterFromApiToVm)
    : [],
  totalPages: characterPage.info.pages,
});
