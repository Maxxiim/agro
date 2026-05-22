import { Outlet } from "react-router-dom";
import Header from "../header/Header";
import Footer from "../footer/Footer";
import ScrollToTop from "./ScrollToTop";
import styles from "./mainLayout.module.scss";

function MainLayout() {
  return (
    <div className={styles.layout}>
      <ScrollToTop />
      <Header />
      <main className={styles.main}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default MainLayout;
