function InfoTooltip({ isOpen, isSuccess, onClose }) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="popup popup_type_tooltip">
      <button
        aria-label="Cerrar"
        className="popup__button popup__button_close"
        type="button"
        onClick={onClose}
      />
      <div className="popup__tooltip">
        <div className={`popup__tooltip-icon ${isSuccess ? "popup__tooltip-icon_success" : "popup__tooltip-icon_error"}`} />
        <p className="popup__tooltip-text">
          {isSuccess
            ? "Correcto! Ya estas registrado."
            : "Uy, algo salio mal. Por favor, intentalo de nuevo."}
        </p>
      </div>
    </div>
  );
}

export default InfoTooltip;
