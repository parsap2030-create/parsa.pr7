import Header from '@/components/Header'
import React from 'react'

function RootLayout({children}) {
  return (
    <div>
        <Header />
      {children}
    </div>
  )
}

export default RootLayout
