import React from 'react';
import AnsiToHtml from 'ansi-to-html';

import { LogViewerProps } from '../types/LogViewerProps';

import { EmitterContext } from '../context/EmitterContext';

import '../css/log-viewer.css';

const LogViewer: React.FC<LogViewerProps> = ({ onClose }) => {

    const {
        emitterSubscribe,
        emitterUnsubscribe
    } = React.useContext(EmitterContext);

    const [logs, setLogs] = React.useState<string>('');
    
    const logContainerRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
        const onLog = (log: string) => {
            setLogs((prevLogs) => prevLogs + log + '\n');
        };

        emitterSubscribe(onLog);

        return () => {
            emitterUnsubscribe(onLog);
        };
    }, [emitterSubscribe, emitterUnsubscribe]);

    React.useLayoutEffect(() => {
        if (logContainerRef.current) {
            logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
        }
    }, [logs]);

    // console.log("LogViewer 렌더링됨");
    return (
        <div className="log-viewer-modal">
            <div className="log-viewer-header">
                <div className="log-viewer-header-spacer" />
                <div className='log-viewer-header-title'>📦 Execution Log</div>
                <div className="log-viewer-close-btn-wrapper">
                    <button onClick={onClose} className="log-viewer-close-button">Exit</button>
                </div>
            </div>
            <div className="log-viewer-container" ref={logContainerRef}>
                <pre className="log-viewer-content" dangerouslySetInnerHTML={{ __html: new AnsiToHtml().toHtml(logs) }} />
            </div>
        </div>
    );
};

export default LogViewer;
