import React from "react";
import { createBrowserRouter, type RouteObject } from "react-router-dom";
import { App } from "../App";
import HomePage from "../pages/HomePage";

export const AppRoutes: RouteObject[] = [
  {
    element: <App />,
    path: "/",
    children: [
      {
        path: "/",
        element: <HomePage />,
      },
    ],
  },
];

export const router = createBrowserRouter(AppRoutes, { basename: "/ui" });
