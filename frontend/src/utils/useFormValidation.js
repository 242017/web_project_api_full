//Custom hook para validar FORMS con uso de useRef

import { useCallback, useEffect, useState } from 'react';

const useFormValidation = (config, formRef) => {
  const [inputList, setInputList] = useState([]);
  const [buttonElement, setButtonElement] = useState(null);
  const [errors, setErrors] = useState({})
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    const form = formRef.current;
    if (form) {
      setInputList(Array.from(form.querySelectorAll(config.inputSelector)));
      setButtonElement(form.querySelector(config.submitButtonSelector));
    }
  }, [config, formRef]);

  const showInputError = useCallback((inputElement, errorMessage) => {
    if (inputElement && inputElement.id) {
      const errorElement = formRef.current.querySelector(`.${inputElement.id}-error`);
      if (errorElement) {
        inputElement.classList.add(config.inputErrorClass);
        setErrors((state) => ({...state, [inputElement.id]:errorMessage}))
        errorElement.textContent = errorMessage;
        errorElement.classList.add(config.errorClass);
      }
    }
  }, [config.errorClass, config.inputErrorClass, formRef]);
  
  const hideInputError = useCallback((inputElement) => {
    if (inputElement && inputElement.id) {
      const errorElement = formRef.current.querySelector(`.${inputElement.id}-error`);
      if (errorElement) {
        inputElement.classList.remove(config.inputErrorClass);
        setErrors((state) => ({...state, [inputElement.id]:""}))
        errorElement.classList.remove(config.errorClass);
        errorElement.textContent = "";
      }
    }
  }, [config.errorClass, config.inputErrorClass, formRef]);
  

  const checkInputValidity = useCallback((inputElement) => {
    if (inputElement) {
      if (!inputElement.validity.valid) {
        showInputError(inputElement, inputElement.validationMessage);
      } else {
        hideInputError(inputElement);
      }
    }
  }, [hideInputError, showInputError]);

  const hasInvalidInput = useCallback(() => {
    return inputList.some((inputElement) => !inputElement.validity.valid);
  }, [inputList]);

  const toggleButtonState = useCallback(() => {
    if (buttonElement) {
      if (hasInvalidInput()) {
        buttonElement.classList.add(config.inactiveButtonClass);
        buttonElement.setAttribute("disabled", "");
      } else {
        buttonElement.classList.remove(config.inactiveButtonClass);
        buttonElement.removeAttribute("disabled");
      }
    }
  }, [buttonElement, config.inactiveButtonClass, hasInvalidInput]);

  useEffect(() => {
    const handleInput = (inputElement) => {
      return () => {
        checkInputValidity(inputElement);
        toggleButtonState();
      };
    };
  
    inputList.forEach((inputElement) => {
      const onInput = handleInput(inputElement);
      inputElement.addEventListener("input", onInput);
  
      // Guardar referencia para eliminar el event listener más tarde
      inputElement.onInput = onInput;
      setIsReady(true);
    });
  
    return () => {
      inputList.forEach((inputElement) => {
        const { onInput } = inputElement;
        inputElement.removeEventListener("input", onInput);
      });
    };
  }, [checkInputValidity, inputList, toggleButtonState]);
  

  const resetValidation = useCallback(() => {
    inputList.forEach((inputElement) => {
      hideInputError(inputElement);
    });
    toggleButtonState();
  }, [hideInputError, inputList, toggleButtonState]);

  return { resetValidation, errors, isReady };
};

export default useFormValidation;
