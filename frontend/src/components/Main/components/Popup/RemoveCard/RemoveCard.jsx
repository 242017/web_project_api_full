import { useCallback, useContext, useEffect } from 'react';
import CurrentUserContext from '@contexts/CurrentUserContext';

export default function RemoveCard(props) {
  const { onCardDelete } = props;
  const { _id } = props.card;
  const deleteContext = useContext(CurrentUserContext);
  const {isLoading} = deleteContext;

  const handleDeleteClick = useCallback(async (cardId) => {
    try {
        await onCardDelete(cardId);
    } catch (error) {
        console.log(error);
    }
  }, [onCardDelete]);

useEffect(() => {
  function handleEnterKey(e) {
      if (e.key === 'Enter') {
        handleDeleteClick(_id);
      }
  }

  document.addEventListener('keydown', handleEnterKey);
  return () => {
      document.removeEventListener('keydown', handleEnterKey);
  };
}, [_id, handleDeleteClick]);

    return (
        <div className="popup__trash">
            <button type="button" className="popup__button popup__button_trash" onClick={() => handleDeleteClick(_id)}>
              {isLoading ? "Borrando.." : "Sí"}
            </button>
          </div>
    )
}
