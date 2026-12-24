import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { TrackerProvider } from './context/TrackerContext.tsx'
import { BackingTrack } from './components/UI/BackingTrack'
import { holidayAssets } from './config'

const backingTrack = holidayAssets.backingTrack

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <TrackerProvider>
      <App />
      {backingTrack && (
        <BackingTrack src={backingTrack.src} title={backingTrack.title} />
      )}
    </TrackerProvider>
  </React.StrictMode>,
)