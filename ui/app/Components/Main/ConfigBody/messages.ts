import { defineMessage, defineMessages } from "react-intl";

export const tableColumnMessages = defineMessages({
  nameHeader: {
    defaultMessage: "Configuration",
    description: "Gives the configuration name",
    id: "WjRrZBn+gAng0WF6",
  },
  configTypeHeader: {
    defaultMessage: "Type",
    description: "Gives info about the type of configuration that is created",
    id: "ymMQ4TFqHzPLlczR",
  },
  createdTimeHeader: {
    defaultMessage: "Created On",
    description: "Job Created Time",
    id: "ydpunpkfWtLBoPmv",
  },
  lastModifiedHeader: {
    defaultMessage: "Last Modified Time",
    description: "Gives Last Modified Time",
    id: "41ehd3SK+MuB+3jg",
  },
  versionHeader: {
    defaultMessage: "Job Version",
    description: "Gives the version of job that is the document version",
    id: "7tpJD1Yr3yuED+IT",
  },
  statusHeader: {
    defaultMessage: "Status",
    description: "Gives the status of the configuration",
    id: "lhAJlPiDK32Jx9W5",
  },
  authorHeader: {
    defaultMessage: "Author",
    description: "Gives the author of the configuration",
    id: "mEcIowmZFRI/Kip6",
  },
});

export const successMessage = defineMessage({
  defaultMessage: "Success",
  description: "Config Success Indicator Message",
  id: "L2PXFnl0VYoS0biW",
});

export const failedMessage = defineMessage({
  defaultMessage: "Failure",
  description: "Config Fail Indicator Message",
  id: "DbA4FkbwOg4CDOGY",
});

export const unknownUserMessage = defineMessage({
  defaultMessage: "Unknown",
  description: "fallback name when author is not provided",
  id: "wythMBsRlhVkr80z",
});

export const filterBarPlaceholderMessage = defineMessage({
  defaultMessage: "Filter All Columns",
  description: "DataTable Filter bar placeholder message",
  id: "xhw5AItnl7G1Y0Ks",
});
