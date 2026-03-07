import { 
  CallControls, 
  CallParticipantsList, 
  SpeakerLayout,
  StreamTheme 
} from "@stream-io/video-react-sdk";

// Ensure Stream SDK default CSS is imported in your main.jsx or App.jsx.
// For this app we will add `import "@stream-io/video-react-sdk/dist/css/index.css";` to App.jsx.

export default function VideoCallLayout() {
  return (
    <div className="flex flex-col h-full bg-gray-950 text-white stream-theme-customization">
      <StreamTheme>
        {/* Main Video Area */}
        <div className="flex-grow relative overflow-hidden bg-black flex items-center justify-center p-2">
           <SpeakerLayout participantsBarPosition="bottom" />
        </div>

        {/* Video Controls Bar */}
        <div className="bg-gray-900 border-t border-gray-800 p-3">
          <CallControls />
        </div>
      </StreamTheme>
    </div>
  );
}
