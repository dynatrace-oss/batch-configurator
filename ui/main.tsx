import React from "react";
import ReactDOM from "react-dom/client";
import { AppRoot } from "@dynatrace/strato-components/core";
import { ToastContainer } from "@dynatrace/strato-components/notifications";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { RouterProvider } from "react-router-dom";
import ConfigsContextProvider from "./app/Context/ConfigsContext/ConfigsContext";
import SettingsContextProviderV2 from "./app/Context/SettingsContextV2/SettingsContextV2";
import { router } from "./app/Routes/Router";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnMount: false,
      refetchOnWindowFocus: false,
    },
  },
});

const root = ReactDOM.createRoot(document.getElementById("root")!);
root.render(
  <AppRoot>
    <QueryClientProvider client={queryClient}>
      <ConfigsContextProvider>
        <SettingsContextProviderV2>
          <RouterProvider router={router} />
          <ToastContainer />
          <ReactQueryDevtools />
        </SettingsContextProviderV2>
      </ConfigsContextProvider>
    </QueryClientProvider>
  </AppRoot>,
);
