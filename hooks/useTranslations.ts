
import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { translations } from "../lib/translations";

export const useTranslations = () => {
  const { language } = useContext(AppContext);
  return translations[language];
};
   