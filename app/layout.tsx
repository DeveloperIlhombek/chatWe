import { ThemeProvider } from '@/components/theme-provider'
import type { Metadata } from 'next'
import { Geist_Mono, Inter } from 'next/font/google'
import './globals.css'
const inter = Inter({ subsets: ['latin'] })
const geistMono = Geist_Mono({ subsets: ['latin'] })

const metadata: Metadata = {
	title: 'ChatMe',
	description: 'A simple chat application built with Next.js and TypeScript.',
}

type RootLayoutProps = {
	children: React.ReactNode
}

function Layout({ children }: RootLayoutProps) {
	return (
		<html lang='en'>
			<body
				className={`min-h-full flex flex-col ${inter.className} ${geistMono.className}`}
			>
				<ThemeProvider
					attribute='class'
					defaultTheme='system'
					enableSystem
					disableTransitionOnChange
				>
					{children}
				</ThemeProvider>
			</body>
		</html>
	)
}

export default Layout
