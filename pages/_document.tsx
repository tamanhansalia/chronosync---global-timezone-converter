import Document, {
  Html,
  Head,
  Main,
  NextScript
} from "next/document";

const tailwindConfig = `
  tailwind.config = {
    darkMode: 'class',
    theme: {
      extend: {
        fontFamily: {
          sans: ['Inter', 'sans-serif'],
          mono: ['JetBrains Mono', 'monospace'],
        },
        colors: {
          brand: {
            50: '#eff6ff',
            100: '#dbeafe',
            500: '#3b82f6',
            600: '#2563eb',
            900: '#1e3a8a',
          },
          dark: {
            bg: '#09090b',
            card: '#18181b',
            border: '#27272a',
            text: '#fafafa',
            muted: '#a1a1aa'
          }
        },
        animation: {
          'fade-in': 'fadeIn 0.3s ease-out forwards',
          'slide-up': 'slideUp 0.4s ease-out forwards',
          'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        },
        keyframes: {
          fadeIn: {
            '0%': { opacity: '0' },
            '100%': { opacity: '1' },
          },
          slideUp: {
            '0%': { opacity: '0', transform: 'translateY(10px)' },
            '100%': { opacity: '1', transform: 'translateY(0)' },
          }
        }
      }
    }
  }
`;

class MyDocument extends Document {
  render() {
    return (
      <Html lang="en">
        <Head>
          <meta charSet="UTF-8" />
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
          <link
            href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
            rel="stylesheet"
          />
          <script src="https://cdn.tailwindcss.com" />
          <script dangerouslySetInnerHTML={{ __html: tailwindConfig }} />
        </Head>
        <body className="bg-white text-zinc-900 dark:bg-dark-bg dark:text-dark-text antialiased selection:bg-brand-500/20 selection:text-brand-600">
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}

export default MyDocument;
