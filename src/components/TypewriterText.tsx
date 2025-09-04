import { useTypewriter } from '@/hooks/useTypewriter';

interface TypewriterTextProps {
  text: string;
  speed?: number;
  delay?: number;
  className?: string;
  showCursor?: boolean;
}

const TypewriterText = ({ 
  text, 
  speed = 50, 
  delay = 0, 
  className = "", 
  showCursor = true 
}: TypewriterTextProps) => {
  const { displayText, isComplete } = useTypewriter({ text, speed, delay });

  return (
    <span className={className}>
      {displayText}
      {showCursor && !isComplete && (
        <span className="inline-block w-0.5 h-6 bg-cyan-400 ml-1 animate-pulse">|</span>
      )}
    </span>
  );
};

export default TypewriterText;