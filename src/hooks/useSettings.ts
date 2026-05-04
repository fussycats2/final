import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "@/store";
import { toggleTheme, setLanguage } from "@/store/settingsSlice";
import { UserSettings } from "@/types/settings";

export const useSettings = () => {
  // 💡 [추가 과제 1]
  const dispatch = useDispatch<AppDispatch>();

  // 💡 [추가 과제 2]
  const { theme, lang } = useSelector(
    (state: RootState) => state.settings
  );

  return {
    theme,
    lang,

    // 💡 [추가 과제 3]
    handleToggleTheme: () => dispatch(toggleTheme()),

    // 💡 [추가 과제 4]
    handleSetLanguage: (newLang: UserSettings["lang"]) =>
      dispatch(setLanguage(newLang)),
  };
};