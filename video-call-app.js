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

function VideoCallApp() {
  try {
    const [userType, setUserType] = React.useState('patient');
    const [callState, setCallState] = React.useState('idle');
    const [roomId, setRoomId] = React.useState(null);
    const [incomingCall, setIncomingCall] = React.useState(null);

    React.useEffect(() => {
      const urlParams = new URLSearchParams(window.location.search);
      const type = urlParams.get('type') || 'patient';
      const room = urlParams.get('roomId');
      setUserType(type);
      if (room) {
        setRoomId(room);
        setCallState('connecting');
      }

      if (type === 'doctor') {
        WebSocketManager.connect(type);
        WebSocketManager.onIncomingCall((callData) => {
          setIncomingCall(callData);
        });
      }
    }, []);

    return (
      <div className="min-h-screen bg-gray-50" data-name="video-call-app" data-file="video-call-app.js">
        <VideoCallHeader userType={userType} />
        <main className="max-w-7xl mx-auto px-4 py-8">
          {callState === 'idle' && !incomingCall && userType === 'patient' && (
            <StartCallView onStartCall={(room) => {
              setRoomId(room);
              setCallState('connecting');
            }} />
          )}
          
          {incomingCall && userType === 'doctor' && (
            <IncomingCallAlert 
              callData={incomingCall}
              onAccept={() => {
                setRoomId(incomingCall.roomId);
                setCallState('connecting');
                setIncomingCall(null);
              }}
              onReject={() => setIncomingCall(null)}
            />
          )}

          {(callState === 'connecting' || callState === 'connected') && roomId && (
            <VideoCallRoom
              roomId={roomId}
              userType={userType}
              onEndCall={() => {
                setCallState('idle');
                setRoomId(null);
              }}
              onStateChange={setCallState}
            />
          )}
        </main>
      </div>
    );
  } catch (error) {
    console.error('VideoCallApp error:', error);
    return null;
  }
}

function StartCallView({ onStartCall }) {
  const [loading, setLoading] = React.useState(false);

  const handleStartCall = async () => {
    setLoading(true);
    try {
      const room = await VideoCallAPI.createRoom();
      await VideoCallAPI.notifyDoctor(room.roomId);
      onStartCall(room.roomId);
    } catch (error) {
      console.error('Failed to start call:', error);
      alert('Unable to connect to video server. Please ensure the backend server is running.\n\nTo start the server:\n1. Open terminal\n2. cd server\n3. npm install\n4. npm start');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto text-center">
      <div className="bg-white rounded-xl shadow-lg p-12">
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <div className="icon-video text-5xl text-green-600"></div>
        </div>
        <h2 className="text-3xl font-bold mb-4">Start Video Consultation</h2>
        <p className="text-gray-600 mb-8">Connect with a doctor via secure video call</p>
        <button
          onClick={handleStartCall}
          disabled={loading}
          className="px-8 py-4 bg-[var(--primary-color)] text-white rounded-lg text-lg font-semibold hover:bg-[var(--accent-color)] disabled:opacity-50"
        >
          {loading ? 'Connecting...' : 'Start Video Call'}
        </button>
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ErrorBoundary><VideoCallApp /></ErrorBoundary>);