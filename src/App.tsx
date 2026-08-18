import React from 'react'
import { AssignmentsProvider } from './store/assignments'
import Header from './components/Header/Header'
import Dashboard from './components/Dashboard/Dashboard'

export default function App() {
  return (
    <AssignmentsProvider>
      <div className="app-root">
        <Header />
        <main className="container">
          <Dashboard />
        </main>
      </div>
    </AssignmentsProvider>
  )
}
