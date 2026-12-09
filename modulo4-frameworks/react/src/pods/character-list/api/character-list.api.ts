import { validateResponse } from '#common/helpers';
import {
  characterPageSchema,
  type CharacterPageApiModel,
} from './character-list.api-model';

export const getCharacterPage = async (
  name = '',
  page = 1,
): Promise<CharacterPageApiModel> => {
  const params = new URLSearchParams();
  if (name) params.set('name', name);
  if (page > 1) params.set('page', String(page));
  const query = params.toString();

  const response = await fetch(`/api/characters${query ? `?${query}` : ''}`);

  if (!response.ok) {
    throw new Error('No se han podido cargar los personajes');
  }

  return validateResponse(characterPageSchema, await response.json());
};
