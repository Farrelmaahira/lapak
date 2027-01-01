import pages from "./pages";

export default function findPage(pathname: string) {
  const owner = Object.values(pages).find(
    ({ href }) => href !== "/" && (pathname === href || pathname.startsWith(`${href}/`)),
  );
  return owner ?? pages.home;
}
