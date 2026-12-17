import { useEffect, useRef, useState } from "react";
import { Camera, MapPin, ShieldCheck, CircleDot, Square, RotateCcw, CheckCircle2, AlertTriangle } from "lucide-react";

export default function Record() {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const recorderRef = useRef(null);
  const chunksRef = useRef([]);
  const [cameraState, setCameraState] = useState("idle");
  const [gps, setGps] = useState(null);
  const [gpsError, setGpsError] = useState("");
  const [recording, setRecording] = useState(false);
  const [previewUrl, setPreviewUrl] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" } }, audio: true });
      streamRef.current = stream;
      if (videoRef.current) { videoRef.current.srcObject = stream; await videoRef.current.play(); }
      setCameraState("ready");
    } catch (err) { setCameraState("error"); setMessage(err.name === "NotAllowedError" ? "Camera permission was denied. Allow camera access in your browser settings." : "Could not access the camera. Try HTTPS or localhost and check your device."); }
  };

  const getLocation = () => {
    setGpsError("");
    if (!navigator.geolocation) { setGpsError("Geolocation is not supported by this browser."); return; }
    navigator.geolocation.getCurrentPosition(
      p => setGps({ lat: p.coords.latitude, lng: p.coords.longitude, accuracy: Math.round(p.coords.accuracy) }),
      e => setGpsError(e.message || "Location permission was not granted."),
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 0 }
    );
  };

  const startRecording = () => {
    if (!streamRef.current || !window.MediaRecorder) return;
    chunksRef.current = [];
    const recorder = new MediaRecorder(streamRef.current);
    recorderRef.current = recorder;
    recorder.ondataavailable = e => { if (e.data.size) chunksRef.current.push(e.data); };
    recorder.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: recorder.mimeType || "video/webm" });
      setPreviewUrl(URL.createObjectURL(blob));
      setRecording(false);
    };
    recorder.start();
    setRecording(true);
  };

  const stopRecording = () => recorderRef.current?.state === "recording" && recorderRef.current.stop();

  const reset = () => { setPreviewUrl(""); setMessage(""); setCameraState("idle"); setRecording(false); };

  useEffect(() => () => {
    streamRef.current?.getTracks().forEach(track => track.stop());
    if (previewUrl) URL.revokeObjectURL(previewUrl);
  }, [previewUrl]);

  const publishDemo = () => setMessage("Preview complete. This prototype does not upload or publish your video. Backend and verified location submission will be added next.");

  return <div className="page-content record-page"><div className="page-intro"><span className="eyebrow">CONTRIBUTE TO THE MAP</span><h1>Put your place <em>on the map.</em></h1><p>Capture what you can see. Location and recording time help people understand the context.</p></div><div className="record-layout"><section className="camera-panel"><div className="camera-topline"><span><Camera size={16} /> CAMERA STUDIO</span><span className="camera-secure"><ShieldCheck size={14} /> Private until submitted</span></div><div className="camera-stage">{previewUrl ? <video src={previewUrl} controls className="recorded-preview" /> : <><video ref={videoRef} muted playsInline className={`camera-feed ${cameraState === "ready" ? "visible" : ""}`} /><div className="camera-placeholder"><div className="camera-placeholder-icon"><Camera size={28} /></div><strong>{cameraState === "ready" ? "Camera ready" : cameraState === "error" ? "Camera unavailable" : "Your camera preview"}</strong><span>{cameraState === "ready" ? "Check your surroundings before recording." : "Allow camera access to start recording."}</span>{cameraState !== "ready" && <button className="lime-button" onClick={startCamera}>Enable camera <Camera size={16} /></button>}</div></>}{recording && <div className="recording-indicator"><i /> RECORDING</div>}</div><div className="camera-controls">{previewUrl ? <><button className="secondary-button" onClick={reset}><RotateCcw size={16} /> Retake</button><button className="lime-button" onClick={publishDemo}>Continue <CheckCircle2 size={16} /></button></> : <><button className={`record-control ${recording ? "recording" : ""}`} disabled={cameraState !== "ready"} onClick={recording ? stopRecording : startRecording}>{recording ? <Square size={18} fill="currentColor" /> : <CircleDot size={28} />}</button><span>{recording ? "Stop recording" : "Start recording"}</span></>}</div>{message && <div className="inline-notice"><AlertTriangle size={16} />{message}</div>}</section><aside className="record-sidebar"><div className="verification-card"><div className="verification-heading"><span className="verification-icon"><MapPin size={18} /></span><div><strong>Location verification</strong><small>Required for a location report</small></div></div><p>We capture your GPS coordinates at recording time. This helps attach a report to the place it actually documents.</p><button className="secondary-button full-width" onClick={getLocation}> <MapPin size={16} /> {gps ? "Refresh location" : "Get my location"}</button>{gps && <div className="gps-result"><CheckCircle2 size={15} /><span>Location captured · ±{gps.accuracy}m</span></div>}{gpsError && <div className="gps-error">{gpsError}</div>}</div><div className="field-group"><label htmlFor="description">What are we looking at?</label><textarea id="description" value={description} onChange={e => setDescription(e.target.value)} placeholder="Describe the place and what people should notice..." rows={4} /></div><div className="guideline-card"><strong>Before you record</strong><ul><li>Make sure you are physically at the location.</li><li>Keep the camera steady and show useful context.</li><li>Ask permission before filming identifiable people.</li><li>Do not present assumptions as verified facts.</li></ul></div><div className="demo-note">Demo mode: videos remain in this browser session. No upload, account or server-side verification is active.</div></aside></div></div>;
}