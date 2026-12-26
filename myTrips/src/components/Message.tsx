interface MessageProps {
  children: React.ReactNode;
}

export default function Message({ children }: MessageProps) {
  return (
    <div className="flex items-center justify-center px-4 py-10 text-center">
      <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
        {children}
      </p>
    </div>
  );
}
