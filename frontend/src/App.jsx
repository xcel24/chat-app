import { useEffect, useRef, useState } from 'react';
import { io } from 'socket.io-client';
import Lottie from 'react-lottie-player';
import Picker from '@emoji-mart/react';
import emojiData from '@emoji-mart/data';
import './index.css';

function ChatApp() {
  const [username, setUsername] = useState('');
  const [connected, setConnected] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]);
  const [selfId, setSelfId] = useState('');
  const viewportRef = useRef(null);
  const socketRef = useRef(null);
  const [showPicker, setShowPicker] = useState(false);
  const [joinedOnce, setJoinedOnce] = useState(false);

  useEffect(() => {
    if (!socketRef.current) {
      const backendUrl =
        import.meta.env && import.meta.env.VITE_BACKEND_URL
          ? import.meta.env.VITE_BACKEND_URL
          : `${window.location.protocol}//${window.location.hostname}:4000`;
      socketRef.current = io(backendUrl, {
        transports: ['websocket', 'polling'],
        withCredentials: false,
        path: '/socket.io',
      });
    }
    const s = socketRef.current;
    const onConnect = () => {
      setConnected(true);
      setSelfId(s.id);
    };
    const onDisconnect = () => setConnected(false);
    const onSystem = (text) => {
      setMessages((prev) => [...prev, { system: true, text, ts: Date.now() }]);
    };
    const onMessage = (payload) => {
      setMessages((prev) => [...prev, payload]);
    };
    s.on('connect', onConnect);
    s.on('disconnect', onDisconnect);
    s.on('system', onSystem);
    s.on('message', onMessage);
    return () => {
      s.off('connect', onConnect);
      s.off('disconnect', onDisconnect);
      s.off('system', onSystem);
      s.off('message', onMessage);
      // Do not disconnect here to avoid React StrictMode dev double-unmount issues
    };
  }, []);

  useEffect(() => {
    if (connected && username.trim() && !joinedOnce) {
      socketRef.current?.emit('join', username.trim());
      setJoinedOnce(true);
    }
  }, [connected, username, joinedOnce]);

  useEffect(() => {
    if (viewportRef.current) {
      viewportRef.current.scrollTop = viewportRef.current.scrollHeight;
    }
  }, [messages]);

  function handleJoin(e) {
    e.preventDefault();
    if (!username.trim()) return;
    socketRef.current?.emit('join', username.trim());
    setJoinedOnce(true);
    setUsername(''); // Clear input after setting name
  }

  function handleSend(e) {
    e.preventDefault();
    if (!input.trim()) return;
    socketRef.current?.emit('message', input.trim());
    setInput('');
  }

  return (
    <div className='min-h-[100dvh] relative bg-neutral-950'>
      <div className='pointer-events-none absolute inset-0 bg-[radial-gradient(40rem_40rem_at_50%_-10%,rgba(88,28,135,0.25),transparent),radial-gradient(30rem_30rem_at_80%_10%,rgba(59,130,246,0.2),transparent)]' />
      <div className='relative mx-auto max-w-3xl px-4 py-6 md:py-10'>
        <div className='w-full min-h-[100dvh] md:h-[78vh] backdrop-blur-md bg-neutral-900/70 rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.6)] border border-neutral-800 flex flex-col overflow-hidden'>
          <header className='p-4 pt-6 md:pt-4 border-b border-neutral-800 flex items-center justify-between'>
            <div className='flex items-center gap-3'>
              <div className='h-8 w-8 rounded-full bg-gradient-to-tr from-indigo-500 via-fuchsia-500 to-rose-500' />
              <div className='h-8 w-8 -ml-1'>
                <Lottie
                  loop
                  play
                  src='https://assets10.lottiefiles.com/packages/lf20_touohxv0.json'
                  style={{ height: 32, width: 32 }}
                />
              </div>
              <h1 className='text-base md:text-lg font-semibold'>
                Realtime Chat
              </h1>
            </div>
            <div className='flex items-center gap-2 text-xs text-neutral-400'>
              <span
                className={`h-2 w-2 rounded-full ${
                  connected ? 'bg-emerald-400' : 'bg-rose-500'
                }`}
              />
              {connected ? 'Connected' : 'Disconnected'}
            </div>
          </header>

          <div className='flex-1 flex'>
            <aside className='hidden sm:block sm:w-48 md:w-56 border-r border-neutral-800 p-4'>
              <div className='text-xs uppercase tracking-wide text-neutral-400 mb-3'>
                You
              </div>
              <div className='flex items-center gap-3'>
                <div className='h-9 w-9 rounded-full bg-neutral-700 grid place-items-center text-sm font-medium'>
                  {(username || 'A').slice(0, 1).toUpperCase()}
                </div>
                <div className='min-w-0'>
                  <div className='text-sm font-medium truncate'>
                    {username || 'Anonymous'}
                  </div>
                  <div className='text-[11px] text-neutral-400 truncate'>
                    {selfId ? selfId.slice(0, 8) : '—'}
                  </div>
                </div>
              </div>
            </aside>

            <main className='flex-1 flex flex-col'>
              <div
                ref={viewportRef}
                className='flex-1 p-4 overflow-y-auto space-y-3 scrollbar-thin pb-28 md:pb-0'
              >
                {messages.map((m, idx) => {
                  if (m.system) {
                    return (
                      <div
                        key={idx}
                        className='text-center text-[11px] text-neutral-400'
                      >
                        {m.text}
                      </div>
                    );
                  }
                  const isSelf = m.id === selfId;
                  return (
                    <div
                      key={idx}
                      className={`flex ${
                        isSelf ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      {!isSelf && (
                        <div className='h-7 w-7 mr-2 shrink-0 rounded-full bg-neutral-700 grid place-items-center text-[10px] font-medium'>
                          {(m.username || 'U').slice(0, 1).toUpperCase()}
                        </div>
                      )}
                      <div
                        className={`max-w-[75%] ${
                          isSelf ? 'items-end' : 'items-start'
                        } flex flex-col`}
                      >
                        <div className='text-[11px] text-neutral-400 mb-1'>
                          {m.username}
                        </div>
                        <div
                          className={`${
                            isSelf
                              ? 'bg-gradient-to-tr from-indigo-500 via-fuchsia-500 to-rose-500 text-white'
                              : 'bg-neutral-700/70'
                          } rounded-2xl px-4 py-2 text-sm leading-relaxed shadow-sm`}
                        >
                          {m.message}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {joinedOnce ? (
                <div className='relative'>
                  {showPicker && (
                    <div className='absolute -top-2 right-0 translate-y-[-100%] z-50 bg-neutral-900/95 backdrop-blur-md border border-neutral-800 rounded-xl shadow-xl'>
                      <Picker
                        data={emojiData}
                        theme='dark'
                        onEmojiSelect={(emoji) => {
                          if (emoji?.native) {
                            setInput((prev) => prev + emoji.native);
                          }
                        }}
                      />
                    </div>
                  )}
                  <form
                    onSubmit={handleSend}
                    className='p-3 border-t border-neutral-800 flex items-center gap-2 sticky bottom-[env(safe-area-inset-bottom)] left-0 right-0 bg-neutral-900/80 backdrop-blur-md z-10'
                  >
                    <div className='flex-1 flex items-center gap-2 bg-neutral-800/70 border border-neutral-700 rounded-xl px-2 py-2 focus-within:ring-2 focus-within:ring-indigo-500/40'>
                      <button
                        type='button'
                        onClick={() => setShowPicker((v) => !v)}
                        className='shrink-0 h-9 w-9 grid place-items-center rounded-lg hover:bg-neutral-700/60 text-lg'
                        title='Emoji'
                      >
                        😊
                      </button>
                      <input
                        type='text'
                        placeholder='Type a message…'
                        className='flex-1 bg-transparent outline-none text-sm placeholder:text-neutral-500'
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onFocus={() => setShowPicker(false)}
                      />
                    </div>
                    <button
                      className='bg-gradient-to-tr from-indigo-500 via-fuchsia-500 to-rose-500 text-white font-medium px-4 py-2 rounded-xl text-sm disabled:opacity-50 disabled:cursor-not-allowed shadow'
                      disabled={!connected || !input.trim()}
                    >
                      Send
                    </button>
                  </form>
                </div>
              ) : (
                <form
                  onSubmit={handleJoin}
                  className='p-3 border-t border-neutral-800 flex items-center gap-2 sticky bottom-[env(safe-area-inset-bottom)] left-0 right-0 bg-neutral-900/80 backdrop-blur-md z-10'
                >
                  <div className='flex-1 flex items-center gap-2 bg-neutral-800/70 border border-neutral-700 rounded-xl px-3 py-2 focus-within:ring-2 focus-within:ring-indigo-500/40'>
                    <input
                      type='text'
                      placeholder='Choose a display name'
                      className='flex-1 bg-transparent outline-none text-sm placeholder:text-neutral-500'
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                    />
                  </div>
                  <button
                    className='bg-neutral-700 hover:bg-neutral-600 transition text-white font-medium px-4 py-2 rounded-xl text-sm disabled:opacity-50 disabled:cursor-not-allowed'
                    disabled={!username.trim() || joinedOnce}
                  >
                    Set name
                  </button>
                </form>
              )}
            </main>
          </div>

          <form
            onSubmit={handleJoin}
            className='p-3 border-t border-neutral-800 flex items-center gap-2 sticky bottom-[env(safe-area-inset-bottom)] left-0 right-0 bg-neutral-900/80 backdrop-blur-md z-10'
          >
            <div className='flex-1 flex items-center gap-2 bg-neutral-800/70 border border-neutral-700 rounded-xl px-3 py-2 focus-within:ring-2 focus-within:ring-indigo-500/40'>
              <input
                type='text'
                placeholder='Choose a display name'
                className='flex-1 bg-transparent outline-none text-sm placeholder:text-neutral-500'
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
            <button className='bg-neutral-700 hover:bg-neutral-600 transition text-white font-medium px-4 py-2 rounded-xl text-sm'>
              Set name
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ChatApp;
