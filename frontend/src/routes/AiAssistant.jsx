import React, { useState } from 'react'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'

const BYTEZ_API_KEY = import.meta.env.VITE_BYTEZ_API_KEY || "c8e7dea0caa713ffa6bea8a018b8f52e"

export default function AiAssistant() {
    const [messages, setMessages] = useState([
        { role: 'assistant', content: "Hi! I'm your Vale AI Assistant 👋\n\nI'm here to help with equipment operations, safety procedures, troubleshooting, and answer questions about Vale Malaysia's Teluk Rubiah facility." }
    ])
    const [input, setInput] = useState('')
    const [loading, setLoading] = useState(false)

    const handleSend = async (e) => {
        e.preventDefault()
        if (!input.trim() || loading) return

        const userMsg = input
        const newMessages = [...messages, { role: 'user', content: userMsg }]
        setMessages(newMessages)
        setInput('')
        setLoading(true)

        try {
            // Dynamic import to avoid build issues
            const { default: Bytez } = await import('bytez.js')

            const sdk = new Bytez(BYTEZ_API_KEY)
            const model = sdk.model("Qwen/Qwen3-4B-Instruct-2507")

            // Convert messages to Bytez format (only use last 10 messages for context)
            const conversationHistory = newMessages.slice(-10).map(m => ({
                role: m.role,
                content: m.content
            }))

            const { error, output } = await model.run(conversationHistory)

            if (error) {
                setMessages(prev => [...prev, {
                    role: 'assistant',
                    content: "Sorry, I encountered an error: " + (error.message || error)
                }])
            } else {
                setMessages(prev => [...prev, {
                    role: 'assistant',
                    content: output || "I received your message but couldn't generate a response."
                }])
            }
        } catch (err) {
            console.error("Bytez error:", err)
            setMessages(prev => [...prev, {
                role: 'assistant',
                content: `Error: ${err.message || 'Failed to connect to AI service. Please check your API key and internet connection.'}`
            }])
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="flex bg-gray-900 min-h-screen text-white">
            <Sidebar />
            <div className="flex-1 p-6 flex flex-col h-screen overflow-hidden">
                <Navbar />

                <div className="mt-6 flex-1 flex flex-col bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
                    {/* Header */}
                    <div className="p-4 border-b border-gray-700 flex justify-between items-center bg-gray-900/50">
                        <div className="flex items-center">
                            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mr-3">
                                🤖
                            </div>
                            <div>
                                <div className="font-bold">Vale AI Assistant</div>
                                <div className="flex items-center text-xs text-gray-400">
                                    <span className="bg-green-500/20 text-green-400 px-1.5 py-0.5 rounded mr-2">⚡ Powered by Qwen3-4B</span>
                                    <span className="border border-gray-600 px-1.5 py-0.5 rounded">Bytez.js</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex gap-2">
                            <button onClick={() => setMessages([messages[0]])} className="px-3 py-1.5 text-sm bg-gray-800 border border-gray-600 rounded hover:bg-gray-700">New Chat</button>
                        </div>
                    </div>

                    {/* Tabs */}
                    <div className="flex border-b border-gray-700 bg-gray-900/30">
                        <button className="flex-1 py-3 text-sm font-medium border-b-2 border-blue-500 text-blue-400 bg-gray-800/50">Chat</button>
                        <button className="flex-1 py-3 text-sm font-medium text-gray-400 hover:text-gray-200">Analysis</button>
                        <button className="flex-1 py-3 text-sm font-medium text-gray-400 hover:text-gray-200">Insights</button>
                    </div>

                    {/* Chat Area */}
                    <div className="flex-1 overflow-y-auto p-6 space-y-6">
                        <div className="flex flex-col items-center justify-center py-10">
                            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-3xl mb-4 shadow-lg shadow-blue-900/50">
                                🤖
                            </div>
                            <h2 className="text-xl font-bold mb-2">Hi! I'm your Vale AI Assistant 👋</h2>
                            <p className="text-gray-400 text-center max-w-md">
                                I'm here to help with equipment operations, safety procedures, troubleshooting, and answer questions about Vale Malaysia's Teluk Rubiah facility.
                            </p>
                        </div>

                        {messages.slice(1).map((m, i) => (
                            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[80%] p-4 rounded-lg whitespace-pre-wrap ${m.role === 'user' ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-200'}`}>
                                    {m.content}
                                </div>
                            </div>
                        ))}
                        {loading && (
                            <div className="flex justify-start">
                                <div className="bg-gray-700 text-gray-200 p-4 rounded-lg">
                                    <span className="animate-pulse">Thinking...</span>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Input Area */}
                    <div className="p-4 bg-gray-900/50 border-t border-gray-700">
                        <form onSubmit={handleSend} className="relative">
                            <input
                                type="text"
                                value={input}
                                onChange={e => setInput(e.target.value)}
                                placeholder="Message Vale AI Assistant... Ask about equipment, safety, procedures, or troubleshooting help"
                                className="w-full bg-gray-800 border border-gray-600 rounded-lg pl-4 pr-12 py-3 text-gray-200 focus:outline-none focus:border-blue-500"
                                disabled={loading}
                            />
                            <button type="submit" disabled={loading} className="absolute right-2 top-2 p-1.5 text-gray-400 hover:text-white bg-gray-700/50 rounded hover:bg-gray-700 transition disabled:opacity-50">
                                ➤
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}
