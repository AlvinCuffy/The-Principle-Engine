import React, { Component, ErrorInfo, ReactNode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

// Error Boundary catches React errors and shows a UI instead of a white screen
class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean; error: Error | null }> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-8 bg-red-50 text-red-900 h-screen flex flex-col items-center justify-center text-center font-sans">
          <h1 className="text-2xl font-bold mb-4">Preview Error</h1>
          <p className="mb-4">The application crashed. See error below:</p>
          <pre className="bg-white p-4 rounded border border-red-200 text-left text-xs overflow-auto max-w-full mb-6 shadow-sm">
            {this.state.error?.message}
          </pre>
          <button 
            onClick={() => window.location.reload()} 
            className="px-6 py-3 bg-red-600 text-white font-bold rounded shadow hover:bg-red-700 transition-colors uppercase tracking-wider text-sm"
          >
            Reload Preview
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

const container = document.getElementById("root");

if (container) {
  const root = createRoot(container);
  root.render(
    <React.StrictMode>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    </React.StrictMode>
  );
} else {
  console.error("Failed to find the root element");
}