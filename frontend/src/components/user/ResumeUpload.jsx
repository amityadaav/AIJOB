import { useRef, useState } from 'react';
import './ResumeUpload.css';

const ResumeUpload = ({ onUpload }) => {
  const [file, setFile] = useState(null);
  const [drag, setDrag] = useState(false);
  const inputRef = useRef();

  const handleFile = (f) => {
    if (!f) return;
    setFile(f);
    onUpload?.(f);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDrag(false);
    handleFile(e.dataTransfer.files[0]);
  };

  return (
    <div>
      {!file ? (
        <div
          className={`resume-upload-area${drag ? ' dragover' : ''}`}
          onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
          onDragLeave={() => setDrag(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
        >
          <div className="resume-upload-icon">📄</div>
          <div className="resume-upload-title">Upload your resume</div>
          <div className="resume-upload-sub">
            Drag & drop or <span>browse files</span>
            <br />PDF, DOC, DOCX up to 5MB
          </div>
          <input
            ref={inputRef}
            type="file"
            className="hidden-input"
            accept=".pdf,.doc,.docx"
            onChange={(e) => handleFile(e.target.files[0])}
          />
        </div>
      ) : (
        <div className="resume-uploaded">
          <div className="resume-uploaded-icon">📄</div>
          <div>
            <div className="resume-uploaded-name">{file.name}</div>
            <div className="resume-uploaded-size">{(file.size / 1024).toFixed(0)} KB</div>
          </div>
          <button className="resume-remove" onClick={() => setFile(null)}>✕</button>
        </div>
      )}
    </div>
  );
};

export default ResumeUpload;