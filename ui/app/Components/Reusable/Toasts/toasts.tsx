import { showToast } from "@dynatrace/strato-components/notifications";
import type React from "react";

interface ToastPramasType {
  title: string;
  message?: string;
  lifespan?: number | "infinite";
  actions?: React.JSX.Element;
  postition?: "bottom-right" | "bottom-center" | "bottom-left";
}

export const showSuccessToast = ({
  title,
  message,
  postition,
  actions,
}: ToastPramasType) => {
  return showToast({
    type: "success",
    title,
    message,
    position: postition ?? "bottom-right",
    actions,
  });
};

export const showErrorToast = ({
  title,
  message,
  postition,
  actions,
}: ToastPramasType) => {
  return showToast({
    type: "critical",
    title,
    message,
    position: postition ?? "bottom-left",
    actions,
  });
};

export const showInfoToast = ({
  title,
  message,
  lifespan,
  actions,
  postition,
}: ToastPramasType) => {
  return showToast({
    type: "info",
    title,
    message,
    lifespan,
    actions,
    position: postition ?? "bottom-left",
  });
};
