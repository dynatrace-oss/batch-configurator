import { Button } from "@dynatrace/strato-components/buttons";
import { RefreshIcon } from "@dynatrace/strato-icons";
import React from "react";
import { FormattedMessage } from "react-intl";
import { useConfigurationsContext } from "../../../Context/ConfigsContext/ConfigsContext";

const ConfigRefreshButton: React.FC = () => {
  const { refetch, isError, isLoading } = useConfigurationsContext();

  return (
    <Button
      variant="emphasized"
      onClick={() => void refetch()}
      disabled={isLoading}
      color={isError ? "critical" : "neutral"}
      data-testid={isError ? "refresh-btn-error-state" : "refresh-btn-normal"}
    >
      <Button.Prefix>
        <RefreshIcon />
      </Button.Prefix>
      <FormattedMessage defaultMessage="Refresh" id="VuO63E5sXMleDqWp" />
    </Button>
  );
};

export default ConfigRefreshButton;
