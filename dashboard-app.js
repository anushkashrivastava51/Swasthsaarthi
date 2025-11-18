class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Something went wrong</h1>
            <p className="text-gray-600 mb-4">We're sorry, but something unexpected happened.</p>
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

function DashboardApp() {
  try {
    const [language, setLanguage] = React.useState('en');

    React.useEffect(() => {
      try {
        OfflineManager.init();
      } catch (error) {
        console.error('Failed to initialize OfflineManager:', error);
      }
      
      try {
        ReminderScheduler.init();
      } catch (error) {
        console.error('Failed to initialize ReminderScheduler:', error);
      }
    }, []);

    return (
      <LanguageContext.Provider value={{ language, setLanguage }}>
        <div className="min-h-screen bg-gray-50" data-name="dashboard-app" data-file="dashboard-app.js">
          <DashboardHeader />
          <OfflineIndicator />
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8">
              <SymptomChecker />
            </div>
            <div className="grid lg:grid-cols-2 gap-8">
              <MedicineScanner />
              <PrescriptionAnalyzer />
            </div>
            <div className="mt-8">
              <ReminderSystem />
            </div>
            <div className="mt-8">
              <FamilyHealthCard />
            </div>
            <div className="mt-8">
              <VideoCallCTA />
            </div>
            <ChatbotAssistant />
            <VoiceMode />
          </main>
        </div>
      </LanguageContext.Provider>
    );
  } catch (error) {
    console.error('DashboardApp component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <DashboardApp />
  </ErrorBoundary>
);