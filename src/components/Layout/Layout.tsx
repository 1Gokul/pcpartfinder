import { Redirect, Route, Switch } from "wouter";
import { Build } from "../../pages/Build/Build";
import { BuildView } from "../../pages/Build/BuildView";
import { Builds } from "../../pages/Builds/Builds";
import { Browse } from "../../pages/Browse/Browse";
import { DesignSystem } from "../../pages/DesignSystem/DesignSystem";
import { Search } from "../../pages/Search/Search";
import { Footer } from "../Footer/Footer";
import { Header } from "../Header/Header";
import { layoutBodyStyle, layoutContainerStyle, skipLinkStyle } from "./Layout.css";

export function Layout() {
  return (
    <div className={layoutContainerStyle}>
      <a href="#main-content" className={skipLinkStyle}>
        Skip to content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1} className={layoutBodyStyle}>
        <Switch>
          <Route path="/search" component={Search} />
          <Route path="/browse" component={Browse} />
          <Route path="/build" component={Build} />
          <Route path="/build/:id" component={BuildView} />
          <Route path="/builds" component={Builds} />
          <Route path="/design" component={DesignSystem} />
          <Route path="/">
            <Redirect to="/search" />
          </Route>
        </Switch>
      </main>
      <Footer />
    </div>
  );
}
