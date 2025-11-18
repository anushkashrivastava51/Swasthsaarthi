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
            <button onClick={() => window.location.reload()} className="px-6 py-3 bg-[var(--primary-color)] text-white rounded-lg">
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function OutbreakDetection() {
  const [outbreaks, setOutbreaks] = React.useState([]);

  React.useEffect(() => {
    const mockOutbreaks = [
      { disease: 'Dengue', cases: 12, status: 'warning', area: 'Raipur District' },
      { disease: 'Malaria', cases: 8, status: 'monitoring', area: 'Bilaspur Region' }
    ];
    setOutbreaks(mockOutbreaks);
  }, []);

  return (
    <div className="card">
      <h2 className="text-2xl font-bold mb-4">Outbreak Detection</h2>
      <div className="space-y-3">
        {outbreaks.map((outbreak, idx) => (
          <div key={idx} className="p-4 bg-yellow-50 rounded-lg border-l-4 border-yellow-500">
            <h4 className="font-semibold">{outbreak.disease}</h4>
            <p className="text-sm text-gray-600">{outbreak.area}: {outbreak.cases} cases</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function AuthorityDashboardApp() {
  try {
    const [refreshKey, setRefreshKey] = React.useState(0);
    const [showTestDataGenerator, setShowTestDataGenerator] = React.useState(false);

    const handleRefresh = () => {
      setRefreshKey(prev => prev + 1);
    };

    const handleGenerateTestData = async () => {
      if (!navigator.onLine) {
        alert('You are offline. Please connect to the internet to generate test data.');
        return;
      }
      
      if (confirm('Generate test village data? This will create 6 villages with metrics.')) {
        try {
          const result = await generateVillageTestData();
          if (result.success) {
            alert(result.message);
            handleRefresh();
          } else {
            alert('Error: ' + result.message);
          }
        } catch (error) {
          console.error('Test data generation error:', error);
          alert('Failed to generate test data. Please check your connection and try again.');
        }
      }
    };

    return (
      <div className="min-h-screen bg-gray-50" data-name="authority-dashboard-app" data-file="authority-dashboard-app.js">
        <AuthorityHeader onRefresh={handleRefresh} />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-4 flex justify-end">
            <button onClick={handleGenerateTestData} className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-sm">
              Generate Test Data
            </button>
          </div>
          <MetricsOverview key={`metrics-${refreshKey}`} />
          <div className="mt-8">
            <OutbreakDetection key={`outbreak-${refreshKey}`} />
          </div>
          <div className="mt-8">
            <VillageHealthMap key={`map-${refreshKey}`} />
          </div>
          <div className="mt-8">
            <ResourceAllocation key={`resources-${refreshKey}`} />
          </div>
        </main>
      </div>
    );
  } catch (error) {
    console.error('AuthorityDashboardApp component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <AuthorityDashboardApp />
  </ErrorBoundary>
);