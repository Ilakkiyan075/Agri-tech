import React, { Component, ErrorInfo, ReactNode } from "react";
import { AlertTriangle } from "lucide-react";
import { Button } from "./ui/button";

interface Props {
    children: ReactNode;
}

interface State {
    hasError: boolean;
    error: Error | null;
}

class ErrorBoundary extends Component<Props, State> {
    public state: State = {
        hasError: false,
        error: null,
    };

    public static getDerivedStateFromError(error: Error): State {
        return { hasError: true, error };
    }

    public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error("Uncaught error:", error, errorInfo);
    }

    public render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4">
                    <div className="text-center space-y-4 max-w-md">
                        <AlertTriangle className="h-16 w-16 text-red-500 mx-auto" />
                        <h1 className="text-2xl font-bold text-gray-900">Something went wrong</h1>
                        <p className="text-gray-600">
                            We apologize for the inconvenience. An unexpected error has occurred.
                        </p>
                        {this.state.error && (
                            <pre className="text-left bg-gray-100 p-4 rounded text-sm overflow-auto max-h-40">
                                {this.state.error.toString()}
                            </pre>
                        )}
                        <Button
                            onClick={() => window.location.reload()}
                            className="mt-4"
                        >
                            Reload Application
                        </Button>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
