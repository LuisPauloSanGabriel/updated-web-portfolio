import React, { useState, useRef, useEffect } from 'react';
import { RESUME_CONFIG, TERMINAL_COMMANDS } from '../data/portfolioData';

export default function TerminalModal({ isOpen, onClose }) {
  const [history, setHistory] = useState([
    {
      cmd: 'sys_info --summary',
      output: TERMINAL_COMMANDS.whoami,
    },
    {
      cmd: 'check --availability',
      output: TERMINAL_COMMANDS.status,
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const inputRef = useRef(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  if (!isOpen) return null;

  const triggerResumeDownload = () => {
    const link = document.createElement('a');
    link.href = RESUME_CONFIG.downloadUrl;
    link.setAttribute('download', RESUME_CONFIG.fileName);
    link.setAttribute('target', '_blank');
    link.setAttribute('rel', 'noopener noreferrer');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const executeCommand = (rawInput) => {
    const trimmed = rawInput.trim();
    if (!trimmed) return;

    // Normalize inputs like "dev_arch --resume", "--resume", or "resume"
    const normalized = trimmed
      .toLowerCase()
      .replace(/^dev_arch\s+/, '')
      .replace(/^--/, '');

    setCmdHistory((prev) => [trimmed, ...prev]);
    setHistoryIndex(-1);

    if (normalized === 'clear') {
      setHistory([]);
      return;
    }

    if (normalized === 'exit' || normalized === 'quit') {
      onClose();
      return;
    }

    if (normalized === 'help') {
      const available = [...Object.keys(TERMINAL_COMMANDS), 'clear', 'exit']
        .map((c) => `--${c}`)
        .join(', ');
      setHistory((prev) => [
        ...prev,
        {
          cmd: trimmed,
          output: `Available commands: ${available}`,
        },
      ]);
      return;
    }

    if (Object.prototype.hasOwnProperty.call(TERMINAL_COMMANDS, normalized)) {
      const isResume = normalized === 'resume';
      setHistory((prev) => [
        ...prev,
        {
          cmd: trimmed,
          output: TERMINAL_COMMANDS[normalized],
          isDownload: isResume,
        },
      ]);

      if (isResume) {
        triggerResumeDownload();
      }
      return;
    }

    setHistory((prev) => [
      ...prev,
      {
        cmd: trimmed,
        output: `Command not found: "${trimmed}". Type "help" to list valid commands.`,
        isError: true,
      },
    ]);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    executeCommand(inputValue);
    setInputValue('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length > 0) {
        const nextIndex = Math.min(historyIndex + 1, cmdHistory.length - 1);
        setHistoryIndex(nextIndex);
        setInputValue(cmdHistory[nextIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const nextIndex = historyIndex - 1;
        setHistoryIndex(nextIndex);
        setInputValue(cmdHistory[nextIndex]);
      } else {
        setHistoryIndex(-1);
        setInputValue('');
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const cleaned = inputValue.trim().toLowerCase().replace(/^--/, '');
      if (!cleaned) return;
      const allCommands = [...Object.keys(TERMINAL_COMMANDS), 'help', 'clear', 'exit'];
      const match = allCommands.find((cmd) => cmd.startsWith(cleaned));
      if (match) {
        setInputValue(`--${match}`);
      }
    }
  };

  return (
    <div
      className="modal d-block surface-lowest bg-opacity-75"
      tabIndex="-1"
      role="dialog"
      aria-modal="true"
      aria-labelledby="terminalModalTitle"
      onClick={onClose}
    >
      <div
        className="modal-dialog modal-dialog-centered modal-dialog-scrollable modal-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-content terminal-card border-neon-subtle">
          <div className="modal-header terminal-window-bar py-2 px-3">
            <div className="d-flex align-items-center gap-2">
              <span className="window-dot window-dot-red"></span>
              <span className="window-dot window-dot-yellow"></span>
              <span className="window-dot window-dot-green"></span>
              <h5
                className="modal-title font-mono-code text-white ms-2 mb-0"
                id="terminalModalTitle"
              >
                Luis@dev-arch:~ (interactive-cli)
              </h5>
            </div>
            <button
              type="button"
              className="btn-close btn-close-white"
              onClick={onClose}
              aria-label="Close terminal modal"
            ></button>
          </div>

          <div
            className="modal-body surface-lowest p-4"
            onClick={() => inputRef.current?.focus()}
          >
            <div className="terminal-output-log mb-3 pe-2">
              {history.map((entry, idx) => (
                <div key={idx} className="mb-3">
                  <div className="font-mono-code text-neon">$ {entry.cmd}</div>
                  <div
                    className={`font-mono-code mt-1 ${
                      entry.isError ? 'text-danger' : 'text-muted-variant'
                    }`}
                  >
                    &gt; {entry.output}
                  </div>
                  {entry.isDownload && (
                    <div className="mt-1">
                      <a
                        href={RESUME_CONFIG.downloadUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono-label text-neon text-decoration-underline"
                      >
                        [Click here if download did not start automatically]
                      </a>
                    </div>
                  )}
                </div>
              ))}

              {/* Interactive Keyboard Input Line */}
              <form
                onSubmit={handleFormSubmit}
                className="d-flex align-items-center gap-2"
              >
                <label
                  htmlFor="cliPromptInput"
                  className="font-mono-code text-neon mb-0 flex-shrink-0"
                >
                  $
                </label>
                <input
                  ref={inputRef}
                  id="cliPromptInput"
                  type="text"
                  className="terminal-prompt-input"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Type a command (e.g. help, resume, stack)..."
                  autoComplete="off"
                  spellCheck="false"
                />
              </form>

              <div ref={bottomRef}></div>
            </div>

            <div className="p-3 border-top border-subtle">
              <div className="font-mono-label text-outline mb-2">
                // Execute Quick Command:
              </div>
              <div className="d-flex flex-wrap gap-2">
                {Object.keys(TERMINAL_COMMANDS).map((cmd) => (
                  <button
                    key={cmd}
                    type="button"
                    className="btn btn-surface btn-sm px-2 py-1"
                    onClick={() => {
                      executeCommand(`dev_arch --${cmd}`);
                      inputRef.current?.focus();
                    }}
                  >
                    --{cmd}
                  </button>
                ))}
                <button
                  type="button"
                  className="btn btn-surface btn-sm px-2 py-1"
                  onClick={() => {
                    executeCommand('clear');
                    inputRef.current?.focus();
                  }}
                >
                  clear
                </button>
              </div>
            </div>
          </div>

          <div className="modal-footer surface-container border-top border-subtle py-2 px-3">
            <button
              type="button"
              className="btn btn-neon btn-sm px-3 py-1"
              onClick={onClose}
            >
              Close Session
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}