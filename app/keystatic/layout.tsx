import KeystaticApp from "./keystatic";

export const metadata = {
  title: "Hiyu Studio CMS",
  robots: {
    index: false,
    follow: false,
  },
};

export default function KeystaticLayout() {
  return <KeystaticApp />;
}
