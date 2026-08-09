export const metadata = {
  title: 'Мой дневник',
  description: 'Личный дневник',
}

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body style={{ margin: 0, background: '#0f0f0f', color: '#fff', fontFamily: '-apple-system, sans-serif' }}>
        {children}
      </body>
    </html>
  )
}
