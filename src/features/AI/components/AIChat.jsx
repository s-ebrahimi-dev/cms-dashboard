import { useState } from "react";

function AIChat({ onClose }) {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = async (e) => {
    e.preventDefault();

    const trimmedMessage = message.trim();

    if (!trimmedMessage || isLoading) return;

    // نمایش پیام کاربر
    setMessages((prevMessages) => [
      ...prevMessages,
      {
        id: Date.now(),
        role: "user",
        content: trimmedMessage,
      },
    ]);

    setMessage("");
    setIsLoading(true);

    try {
      const updatedMessages = [
        ...messages,
        {
          role: "user",
          content: trimmedMessage,
        },
      ];
      // ارسال پیام به Backend
      const response = await fetch("/api/ai/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: updatedMessages,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "AI request failed");
      }

      // نمایش پاسخ هوش مصنوعی
      setMessages((prevMessages) => [
        ...prevMessages,
        {
          id: Date.now() + 1,
          role: "assistant",
          content: data.answer,
        },
      ]);
    } catch (error) {
      console.error("AI Chat Error:", error);

      setMessages((prevMessages) => [
        ...prevMessages,
        {
          id: Date.now() + 1,
          role: "assistant",
          content:
            "متأسفانه در دریافت پاسخ مشکلی پیش آمد. لطفاً دوباره تلاش کنید.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-24 right-6 z-50 w-80 overflow-hidden rounded-xl bg-white shadow-2xl">
      {/* Header */}
      <div className="flex items-center justify-between bg-blue-600 p-4 text-white">
        <h3 className="font-semibold">AutoCare AI</h3>

        <button type="button" onClick={onClose}>
          ✕
        </button>
      </div>

      {/* Messages */}
      <div className="h-80 space-y-3 overflow-y-auto p-4">
        {messages.length === 0 && (
          <p className="text-sm text-gray-500">سلام! چطور می‌توانم کمکت کنم؟</p>
        )}

        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`w-fit max-w-[90%] rounded-lg p-3 text-sm ${
              msg.role === "user"
                ? "ml-auto bg-blue-100 text-gray-800"
                : "mr-auto bg-gray-100 text-gray-800"
            }`}
          >
            {msg.content}
          </div>
        ))}

        {isLoading && (
          <div className="mr-auto w-fit rounded-lg bg-gray-100 p-3 text-sm text-gray-500">
            در حال دریافت پاسخ...
          </div>
        )}
      </div>

      {/* Input */}
      <form onSubmit={handleSendMessage} className="flex gap-2 border-t p-3">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="پیام خود را بنویسید..."
          disabled={isLoading}
          className="min-w-0 flex-1 rounded-lg border px-3 py-2 text-sm outline-none focus:border-blue-500"
        />

        <button
          type="submit"
          disabled={isLoading || !message.trim()}
          className="rounded-lg bg-blue-600 px-4 py-2 text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          ارسال
        </button>
      </form>
    </div>
  );
}

export default AIChat;
