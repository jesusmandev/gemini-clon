import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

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
    error: null
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
  }

  private handleReset = () => {
    try {
      localStorage.removeItem("gemini_chats");
    } catch {
      // ignore
    }
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#131314] text-[#e2e8f0] p-6">
          <div className="max-w-md w-full bg-[#1e1f20] border border-white/10 rounded-3xl p-8 shadow-2xl text-center flex flex-col items-center">
            <div className="p-4 bg-red-500/10 text-red-400 rounded-2xl mb-4 border border-red-500/20">
              <AlertTriangle size={36} />
            </div>
            <h1 className="text-xl font-medium mb-2 text-white">Algo salió mal</h1>
            <p className="text-sm text-gray-400 mb-6 leading-relaxed">
              Ocurrió un error inesperado al cargar la aplicación. Puedes intentar recargar la página o restablecer los datos guardados.
            </p>
            {this.state.error && (
              <pre className="w-full text-left bg-black/40 p-3 rounded-xl text-xs text-red-300 font-mono mb-6 overflow-x-auto max-h-32">
                {this.state.error.message}
              </pre>
            )}
            <div className="flex gap-3 w-full">
              <button
                onClick={() => window.location.reload()}
                className="flex-1 flex items-center justify-center gap-2 py-3 px-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-medium transition-colors"
              >
                <RotateCcw size={16} />
                Recargar
              </button>
              <button
                onClick={this.handleReset}
                className="flex-1 py-3 px-4 bg-white/5 hover:bg-white/10 text-gray-300 border border-white/10 rounded-xl text-sm font-medium transition-colors"
              >
                Restablecer datos
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
