import { createContext } from "react";

const CurrentUserContext = createContext({
  currentUser: {
    name: "",
    about: "",
    avatar: "",
  },
});

export default CurrentUserContext;