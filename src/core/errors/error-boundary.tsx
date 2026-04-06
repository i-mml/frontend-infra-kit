"use client";

import { Component, type ErrorInfo, type ReactNode } from "react";
import { logger } from "@/core/errors/logger";

type Props = { children: ReactNode };
type State = { hasError: boolean };

export class AppErrorBoundary extends Component<Props, State> {
  public state: State = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    logger.error("Error boundary captured error", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          Something went wrong. Please refresh the page.
        </div>
      );
    }

    return this.props.children;
  }
}
