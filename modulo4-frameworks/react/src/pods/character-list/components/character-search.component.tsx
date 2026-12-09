interface Props {
  name: string;
  onNameChange: (name: string) => void;
}

export const CharacterSearch = (props: Props) => {
  const { name, onNameChange } = props;

  return (
    <input
      type="search"
      className="input input-bordered w-full sm:max-w-xs"
      placeholder="Buscar personaje por nombre"
      value={name}
      onChange={(e) => onNameChange(e.target.value)}
    />
  );
};
