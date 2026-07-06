"use client";

import React, { useState } from "react";
import { sendMessage } from "@/actions/messaging";
import { Send, User, MessageSquare } from "lucide-react";

interface Partner {
  id: string;
  name: string | null;
  email: string;
}

export default function MessagesClient({
  partners,
  userId,
}: {
  partners: Partner[];
  userId: string;
}) {
  const [activePartner, setActivePartner] = useState<Partner | null>(partners[0] || null);
  const [text, setText] = useState("");
  
  // Local message log for testing
  const [messages, setMessages] = useState<any[]>([
    {
      id: "m1",
      senderId: "buyer-id",
      receiverId: userId,
      content: "Hello! We are looking to procure 100 tons of Golden Durum Wheat. Can you support this volume?",
      createdAt: new Date(Date.now() - 3600000),
    },
    {
      id: "m2",
      senderId: userId,
      receiverId: "buyer-id",
      content: "Yes, we can absolutely support that. Let's arrange a call to discuss shipment details.",
      createdAt: new Date(Date.now() - 1800000),
    },
  ]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() || !activePartner) return;

    const content = text;
    setText("");

    // Call server action
    const res = await sendMessage(userId, activePartner.id, content);
    if (res.success) {
      setMessages([
        ...messages,
        {
          id: res.message?.id || Date.now().toString(),
          senderId: userId,
          receiverId: activePartner.id,
          content,
          createdAt: new Date(),
        },
      ]);
    } else {
      alert(res.error || "Failed to send message");
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm h-[600px] flex">
      {/* Sidebar List */}
      <div className="w-80 border-r border-slate-100 dark:border-slate-800 flex flex-col">
        <div className="p-5 border-b border-slate-100 dark:border-slate-800">
          <h3 className="font-display font-bold text-slate-900 dark:text-white text-sm uppercase tracking-wider">Messages Log</h3>
        </div>
        <div className="flex-grow overflow-y-auto p-3.5 space-y-1">
          {partners.length === 0 ? (
            <div className="text-center text-slate-400 py-12 text-xs">
              No conversations started yet.
            </div>
          ) : (
            partners.map((p) => (
              <button
                key={p.id}
                onClick={() => setActivePartner(p)}
                className={`w-full flex items-center gap-3 p-3 rounded-xl transition-colors text-left ${
                  activePartner?.id === p.id
                    ? "bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800"
                    : "hover:bg-slate-50/50"
                }`}
              >
                <div className="h-9 w-9 bg-emerald-600 rounded-lg text-white font-bold flex items-center justify-center text-xs uppercase">
                  {p.name?.slice(0, 2) || "CO"}
                </div>
                <div className="min-w-0 flex-grow">
                  <p className="text-xs font-bold text-slate-900 dark:text-white truncate">{p.name || p.email}</p>
                  <p className="text-[10px] text-slate-400 truncate">Click to open chat history</p>
                </div>
              </button>
            ))
          )}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-grow flex flex-col justify-between bg-slate-50/50 dark:bg-slate-950/20">
        {activePartner ? (
          <>
            {/* Header */}
            <div className="bg-white dark:bg-slate-900 px-6 py-4.5 border-b border-slate-100 dark:border-slate-800 flex items-center gap-3">
              <div className="h-9 w-9 bg-emerald-600 rounded-lg text-white font-bold flex items-center justify-center text-xs">
                {activePartner.name?.slice(0, 2) || "CO"}
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white">{activePartner.name || activePartner.email}</h4>
                <span className="text-[10px] text-emerald-500 font-semibold flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span> Online
                </span>
              </div>
            </div>

            {/* Message log */}
            <div className="flex-grow overflow-y-auto p-6 space-y-4">
              {messages.map((m) => {
                const isMe = m.senderId === userId;
                return (
                  <div key={m.id} className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`max-w-md px-4.5 py-3 rounded-2xl text-xs leading-relaxed ${
                        isMe
                          ? "bg-emerald-600 text-white rounded-br-none shadow"
                          : "bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 text-slate-800 dark:text-slate-200 rounded-bl-none shadow-sm"
                      }`}
                    >
                      <p>{m.content}</p>
                      <span
                        className={`text-[9px] block text-right mt-1.5 font-medium ${
                          isMe ? "text-emerald-200" : "text-slate-400"
                        }`}
                      >
                        {new Date(m.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Input Form */}
            <form onSubmit={handleSend} className="bg-white dark:bg-slate-900 p-4 border-t border-slate-100 dark:border-slate-800 flex gap-2">
              <input
                type="text"
                required
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Type your message terms..."
                className="flex-grow bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-white"
              />
              <button
                type="submit"
                className="p-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow-md transition-colors"
              >
                <Send className="h-4.5 w-4.5" />
              </button>
            </form>
          </>
        ) : (
          <div className="flex-grow flex flex-col justify-center items-center text-slate-400 p-12">
            <MessageSquare className="h-12 w-12 text-slate-300 dark:text-slate-800 mb-4" />
            <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200">No Chat Selected</h4>
            <p className="text-xs text-slate-400 mt-1">Select a partner entity from the sidebar menu to view chat logs.</p>
          </div>
        )}
      </div>
    </div>
  );
}
