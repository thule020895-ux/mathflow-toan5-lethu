
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { FirebaseProvider } from './components/FirebaseProvider';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  declare props: Readonly<{ children: React.ReactNode }>;
  state: ErrorBoundaryState = { hasError: false, errorMessage: '' };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || 'Đã xảy ra lỗi không mong muốn.'
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('MathFlow runtime error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-emerald-50 p-6">
          <div className="max-w-md w-full bg-white rounded-3xl border-2 border-emerald-300 shadow-xl p-6 text-center space-y-4">
            <h1 className="text-xl font-black text-emerald-900">
              MathFlow - TOÁN 5 cần tải lại
            </h1>
            <p className="text-sm font-medium text-slate-600">
              Ứng dụng vừa gặp sự cố hiển thị tạm thời. Thầy cô và các em hãy bấm nút bên dưới để tải lại trang.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm shadow-md cursor-pointer"
            >
              Tải lại ứng dụng
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <AppErrorBoundary>
      <FirebaseProvider>
        <App />
      </FirebaseProvider>
    </AppErrorBoundary>
  </React.StrictMode>
);
