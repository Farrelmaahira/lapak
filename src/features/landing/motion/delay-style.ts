export default function delayStyle(seconds: number) {
  return { "--delay": `${seconds}s` } as React.CSSProperties;
}
