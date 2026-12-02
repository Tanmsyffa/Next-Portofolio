import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="id" suppressHydrationWarning>
      <Head>
        <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#09090b" />
        <meta name="theme-color" media="(prefers-color-scheme: light)" content="#fafafa" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="alternate icon" href="/favicon.ico" />
      </Head>
      <body className="antialiased">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
