import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="en">
       <Head>
          <link rel="icon" type="image/png" href="/kowkun-games/favicon.png" sizes="256x256" />
          <title>Kowkun Games</title>
          <meta name="google-site-verification" content="2UPO4L1lJqmSdwwDPOwGRCYEAw_DrYOg_UgWjVffMmo" />
        <meta name="description" content="Kowkun Games предлагает разнообразные игры: сапёр, 2048, судоку, жизнь, заставка, четыре масти, лабиринт, шашки, шахматы, змейка, тетрис, пятнашки..." />
        <meta name="keywords" content="kowkun, games, игры, сапёр, 2048, судоку, жизнь, заставка, четыре масти, лабиринт, шашки, шахматы, змейка, тетрис, пятнашки." />
        </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
