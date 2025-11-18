class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true };
    }

    componentDidCatch(error, errorInfo) {
        console.error('Prescription Detector error:', error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
                    <div className="card max-w-md text-center">
                        <div className="icon-alert-circle text-4xl text-red-600 mb-4"></div>
                        <h2 className="text-2xl font-bold mb-2">Something went wrong</h2>
                        <p className="text-[var(--text-secondary)] mb-4">
                            Please refresh the page and try again
                        </p>
                        <button onClick={() => window.location.reload()} className="btn-primary">
                            Reload Page
                        </button>
                    </div>
                </div>
            );
        }
        return this.props.children;
    }
}

function App() {
    return (
        <ErrorBoundary>
            <PrescriptionDetector />
        </ErrorBoundary>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);