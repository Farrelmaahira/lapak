interface AuthHeadingProps {
  title: string;
  children?: React.ReactNode;
}

export default function AuthHeading({ title, children }: AuthHeadingProps) {
  return (
    <>
      <h1 className="text-display-md font-bold text-balance">{title}</h1>
      <p className="mt-5 text-lg font-medium">{children}</p>
    </>
  );
}
