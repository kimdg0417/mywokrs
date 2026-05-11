// @ts-nocheck
import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="ko" className="scroll-smooth">
      <Head>
        <meta name="description" content="Engineering Beyond Gravity - ROS, AI, Embedded 기술 기반의 자율 시스템 포트폴리오" />
      </Head>
      <body className="bg-background text-white antialiased">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
