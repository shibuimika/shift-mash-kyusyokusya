import React, { useEffect } from 'react';
import Head from 'next/head';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
}

const Layout: React.FC<LayoutProps> = ({ children, title = 'SHIFT MASH' }) => {
  useEffect(() => {
    // ページ遷移時に画面を最上部にスクロール
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content="直近で働ける求人を素早く探索" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <div className="min-h-screen bg-gray-50">
        <main className="max-w-md mx-auto bg-white min-h-screen">
          {children}
        </main>
      </div>
    </>
  );
};

export default Layout;

