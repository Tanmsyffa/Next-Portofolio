import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="id" suppressHydrationWarning>
      <Head>
        <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#09090b" />
        <meta name="theme-color" media="(prefers-color-scheme: light)" content="#fafafa" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="alternate icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <link
          rel="alternate"
          type="application/rss+xml"
          title="Catatan Teknis - Sultan Tammam Musyaffa"
          href="/rss.xml"
        />
      </Head>
      <body className="antialiased">
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var s=localStorage.getItem('portfolio-style');if(s==='minimalism'||s==='neobrutalism'||s==='neumorphism'||s==='bento'||s==='editorial'||s==='nailong'){document.documentElement.setAttribute('data-style',s);}else{document.documentElement.setAttribute('data-style','minimalism');}}catch(e){}})();",
          }}
        />
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
