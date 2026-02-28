import { useState, useEffect } from 'react';

interface CodeIntroProps {
  onComplete: () => void;
}

export function CodeIntro({ onComplete }: CodeIntroProps) {
  const [displayedLines, setDisplayedLines] = useState<string[]>([]);
  const [currentLine, setCurrentLine] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);
  const [showCursor, setShowCursor] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  const codeLines = [
    '> initializing engine...',
    '> loading design systems... ✓',
    '> compiling ideas into reality... ✓',
    '> importing innovation modules... ✓',
    '> const website = await createAmazingExperience();',
    '> rendering your digital future... ✓',
    '> build complete. launching...',
  ];

  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 400);
    return () => clearInterval(cursorInterval);
  }, []);

  useEffect(() => {
    if (currentLine >= codeLines.length) {
      setTimeout(() => setFadeOut(true), 50);
      setTimeout(onComplete, 100);
      return;
    }

    const line = codeLines[currentLine];
    if (currentChar < line.length) {
      const timeout = setTimeout(() => {
        setDisplayedLines(prev => {
          const newLines = [...prev];
          newLines[currentLine] = line.substring(0, currentChar + 1);
          return newLines;
        });
        setCurrentChar(prev => prev + 1);
      }, 25 + Math.random() * 20);
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setCurrentLine(prev => prev + 1);
        setCurrentChar(0);
      }, 300);
      return () => clearTimeout(timeout);
    }
  }, [currentLine, currentChar, codeLines.length, onComplete]);

  return (
    <div className={`fixed inset-0 bg-[#0a0a0f] z-50 flex items-center justify-center transition-opacity duration-1000 ${fadeOut ? 'opacity-0' : 'opacity-100'}`}>
      <div className="absolute inset-0 overflow-hidden">
        {/* Matrix-style background */}
        <div className="absolute inset-0 opacity-10">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute text-emerald-500 text-xs font-mono animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
              }}
            >
              {Math.random() > 0.5 ? '1' : '0'}
            </div>
          ))}
        </div>
      </div>

      <div className="relative w-full max-w-3xl mx-4">
        {/* Terminal window */}
        <div className="bg-[#1a1a2e] rounded-xl overflow-hidden shadow-2xl shadow-purple-500/20 border border-purple-500/20">
          {/* Terminal header */}
          <div className="flex items-center gap-2 px-4 py-3 bg-[#16162a] border-b border-purple-500/20">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <span className="ml-4 text-gray-400 text-sm font-mono">Compile-cli</span>
          </div>
          
          {/* Terminal content */}
          <div className="p-6 font-mono text-sm md:text-base min-h-[300px]">
            {displayedLines.map((line, index) => (
              <div
                key={index}
                className={`mb-2 ${
                  line.includes('✓') 
                    ? 'text-emerald-400' 
                    : line.includes('const') 
                    ? 'text-purple-400' 
                    : line.includes('launching')
                    ? 'text-cyan-400 animate-pulse'
                    : 'text-gray-300'
                }`}
              >
                {line}
              </div>
            ))}
            <span className={`inline-block w-2 h-5 bg-emerald-400 ${showCursor ? 'opacity-100' : 'opacity-0'}`} />
          </div>
        </div>

        {/* Glow effect */}
        <div className="absolute -inset-4 bg-gradient-to-r from-purple-500/20 via-cyan-500/20 to-emerald-500/20 blur-3xl -z-10 animate-pulse" />
      </div>
    </div>
  );
}
