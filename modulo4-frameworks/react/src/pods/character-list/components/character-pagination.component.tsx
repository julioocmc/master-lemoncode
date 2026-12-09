interface Props {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export const CharacterPagination = (props: Props) => {
  const { page, totalPages, onPageChange } = props;

  if (totalPages <= 1) {
    return null;
  }

  return (
    <div className="join self-center">
      <button
        className="btn join-item"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
      >
        Anterior
      </button>
      <span className="btn join-item pointer-events-none">
        Página {page} de {totalPages}
      </span>
      <button
        className="btn join-item"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        Siguiente
      </button>
    </div>
  );
};
