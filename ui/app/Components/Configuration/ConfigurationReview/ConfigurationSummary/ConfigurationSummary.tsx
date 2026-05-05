import { Markdown } from "@dynatrace/strato-components-preview/content";
import React from "react";
import { useSettingsContext } from "../../../../Context/SettingsContextV2/SettingsContextV2";
import { type HostConfigTypes } from "../../../../Interfaces/hostSettingsTypes";
import { convertSettingsIntoReadableSummary } from "../../../../utils/helpers";
import type { AppSupportedSettingsType } from "../../../../Interfaces/Interfaces";

export const withMarkdownString = (config: AppSupportedSettingsType) => {
  let convertedSettingsObject: Record<string, string[]> = {};

  convertedSettingsObject = convertSettingsIntoReadableSummary(
    // eslint-disable-next-line @typescript-eslint/no-unnecessary-type-assertion
    config.settings as unknown as HostConfigTypes,
  );

  let result = "";

  for (const [category, subItems] of Object.entries(convertedSettingsObject)) {
    result += `${category}:\n`;

    subItems.forEach((subItem) => {
      result += `  * ${subItem}\n`;
    });

    // blank line between categories
    result += `\n`;
  }

  return result.trim();
};

const ConfigurationSummary: React.FC = () => {
  const { config } = useSettingsContext();

  const content = `
  ### Selected Entities

  This batch configuration will be applied to ${Object.keys(config.selectedRows).length} entities.

  ### Changes

  The following changes will be applied:

  ${withMarkdownString(config)}

  `;

  return (
    <div>
      <Markdown>{content}</Markdown>
    </div>
  );
};

export default ConfigurationSummary;
