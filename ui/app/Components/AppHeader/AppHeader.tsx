import { AppHeader as Header } from "@dynatrace/strato-components-preview/layouts";
import React from "react";
import { NavLink } from "react-router-dom";
import { appNameMessage } from "./messages";

const AppHeader: React.FC = () => {
  return (
    <Header>
      {/* Nav Items in App Header */}
      <Header.Navigation data-testid="clickable-app-name">
        <Header.Logo
          as={NavLink}
          to="/"
          appName={appNameMessage.defaultMessage}
        />
      </Header.Navigation>
    </Header>
  );
};

export default AppHeader;
