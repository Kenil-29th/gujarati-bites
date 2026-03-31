import "@/app/globals.css";
import ClientWrapper from "@/components/ClientWrapper";

export const metadata = {
  title: "NastaBazaar - Gujarati Bites",
  description: "Order authentic Gujarati snacks online",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ClientWrapper>{children}</ClientWrapper>
      </body>
    </html>
  );
}
