import { Component, type ErrorInfo, type ReactNode } from "react";

type SectionErrorBoundaryProps = {
  children: ReactNode;
};

type SectionErrorBoundaryState = {
  error: Error | null;
};

export class SectionErrorBoundary extends Component<
  SectionErrorBoundaryProps,
  SectionErrorBoundaryState
> {
  state: SectionErrorBoundaryState = {
    error: null,
  };

  static getDerivedStateFromError(error: Error): SectionErrorBoundaryState {
    return { error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error(error, errorInfo);
  }

  render() {
    if (this.state.error) {
      return (
        <section className="rounded-md border border-border bg-card p-4 text-sm">
          <h2 className="font-medium">섹션을 표시하지 못했습니다.</h2>
          <p className="mt-1 text-muted-foreground">{this.state.error.message}</p>
        </section>
      );
    }

    return this.props.children;
  }
}
