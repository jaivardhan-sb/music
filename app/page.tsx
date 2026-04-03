import ControlNexus from '@/components/ControlNexus'
import PlaybackHub from '@/components/PlaybackHub'
import SessionConsole from '@/components/SessionConsole'
import AudioMatrix from '@/components/AudioMatrix'
import CommandCenter from '@/components/CommandCenter'
import StreamDeck from '@/components/StreamDeck'
import LiveQueueInterface from '@/components/LiveQueueInterface'
import WaveformPanel from '@/components/WaveformPanel'

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-900 text-white p-4">
      <h1 className="text-3xl font-bold mb-8 text-center">Audio Orchestration System</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <ControlNexus />
        <PlaybackHub />
        <SessionConsole />
        <AudioMatrix />
        <CommandCenter />
        <StreamDeck />
        <LiveQueueInterface />
        <WaveformPanel />
      </div>
    </main>
  )
}