import "@tabler/core/dist/css/tabler.min.css";
import "@fontsource-variable/inter";
import "@fontsource-variable/manrope";
import "./style.css";
export const metadata = {
  title: "Relay · Operations workspace",
  description: "Interactive sales and coaching operations demo",
  robots: { index: false, follow: false },
};
export default function Root({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
