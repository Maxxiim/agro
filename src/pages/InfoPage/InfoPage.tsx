import type { ReactNode } from "react";
import type { PageTheme } from "../../data/site";
import ThemedPage from "../../components/layout/ThemedPage/ThemedPage";

interface InfoPageProps {
  theme: PageTheme;
  title: string;
  description: string;
  children: ReactNode;
}

function InfoPage({
  theme,
  title,
  description,
  children,
}: InfoPageProps) {
  return (
    <ThemedPage theme={theme} title={title} description={description}>
      {children}
    </ThemedPage>
  );
}

export default InfoPage;
