class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <button onClick={() => window.location.reload()} className="px-6 py-3 bg-[var(--primary-color)] text-white rounded-lg">
            Reload Page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

function EmergencyGuideApp() {
  try {
    const [selectedScenario, setSelectedScenario] = React.useState(null);

    return (
      <div className="min-h-screen bg-gray-50" data-name="emergency-guide-app" data-file="emergency-guide-app.js">
        <EmergencyGuideHeader />
        <main className="max-w-7xl mx-auto px-4 py-8">
          {!selectedScenario ? (
            <EmergencyScenarios onSelect={setSelectedScenario} />
          ) : (
            <EmergencySteps scenario={selectedScenario} onBack={() => setSelectedScenario(null)} />
          )}
        </main>
      </div>
    );
  } catch (error) {
    console.error('EmergencyGuideApp error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ErrorBoundary><EmergencyGuideApp /></ErrorBoundary>);