import './globals.css'

export const metadata = {
  title: 'AirDosa — AI-Powered Instant Drone Dosa Delivery',
  description: 'Craving a hot, crispy masala dosa? AirDosa delivers freshly-made griddled dosas to your balcony or window sill via autonomous AI drones in under 7 minutes.',
  keywords: 'AirDosa, drone delivery, instant food, dosa delivery, Indian food tech, AI drone delivery, Bangalore food tech',
  authors: [{ name: 'AirDosa Labs' }],
  openGraph: {
    type: 'website',
    title: 'AirDosa — AI-Powered Instant Drone Dosa Delivery',
    description: 'Hot, crispy griddled dosas delivered to your balcony via autonomous AI drones in under 7 minutes.',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  )
}
