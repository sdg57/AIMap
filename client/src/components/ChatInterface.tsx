import { useState, useRef, useEffect } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";

interface ChatMessage {
  id: string;
  sessionId: string;
  role: "user" | "assistant" | "system";
  content: string;
  metadata?: any;
  createdAt: string;
}

interface ChatInterfaceProps {
  playbookId: string;
  companyName: string;
  productName: string;
  audience: string;
  onClose?: () => void;
  defaultExpanded?: boolean;
}

export default function ChatInterface({ 
  playbookId, 
  companyName, 
  productName, 
  audience, 
  onClose,
  defaultExpanded = false
}: ChatInterfaceProps) {
  const [message, setMessage] = useState("");
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  // Fetch chat messages
  const { data: messages = [], isLoading } = useQuery<ChatMessage[]>({
    queryKey: ['/api/playbooks', playbookId, 'chat'],
    refetchInterval: isExpanded ? 2000 : false, // Auto-refresh when chat is open
  });

  // Send message mutation
  const sendMessageMutation = useMutation({
    mutationFn: async (content: string) => {
      const response = await apiRequest('POST', `/api/playbooks/${playbookId}/chat`, { content });
      return await response.json();
    },
    onSuccess: () => {
      setMessage("");
      queryClient.invalidateQueries({ queryKey: ['/api/playbooks', playbookId, 'chat'] });
      // Scroll to bottom after new message
      setTimeout(() => scrollToBottom(), 100);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive"
      });
    }
  });

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (messages.length > 0) {
      scrollToBottom();
    }
  }, [messages]);

  useEffect(() => {
    if (isExpanded && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isExpanded]);

  const handleSendMessage = () => {
    if (!message.trim() || sendMessageMutation.isPending) return;
    sendMessageMutation.mutate(message.trim());
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const getMessageIcon = (role: string) => {
    switch (role) {
      case 'user':
        return <i className="fas fa-user text-blue-600"></i>;
      case 'assistant':
        return <i className="fas fa-robot text-orange-600"></i>;
      default:
        return <i className="fas fa-info-circle text-slate-500"></i>;
    }
  };

  if (!isExpanded) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={() => setIsExpanded(true)}
          className="bg-orange-600 hover:bg-orange-700 text-white shadow-lg rounded-full w-14 h-14 p-0"
          data-testid="button-open-chat"
        >
          <div className="relative">
            <i className="fas fa-comments text-xl"></i>
            {messages.length > 0 && (
              <Badge 
                variant="secondary" 
                className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs w-5 h-5 p-0 flex items-center justify-center"
              >
                {messages.length}
              </Badge>
            )}
          </div>
        </Button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-96 bg-white rounded-lg shadow-2xl border border-slate-200 z-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-600 to-red-600 text-white p-4 rounded-t-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
              <i className="fas fa-robot text-sm"></i>
            </div>
            <div>
              <h3 className="font-semibold text-sm">Strategy Assistant</h3>
              <p className="text-xs text-orange-100">{companyName} × {productName}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsExpanded(false)}
              className="text-white hover:bg-white/20 w-8 h-8 p-0"
              data-testid="button-minimize-chat"
            >
              <i className="fas fa-minus text-sm"></i>
            </Button>
            {onClose && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
                className="text-white hover:bg-white/20 w-8 h-8 p-0"
                data-testid="button-close-chat"
              >
                <i className="fas fa-times text-sm"></i>
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div className="h-96">
        <ScrollArea className="h-full p-4">
          {isLoading ? (
            <div className="flex items-center justify-center h-full text-slate-500">
              <div className="flex items-center gap-2">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-orange-600"></div>
                Loading conversation...
              </div>
            </div>
          ) : messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-4">
                <i className="fas fa-comments text-orange-600 text-2xl"></i>
              </div>
              <h4 className="font-semibold text-slate-900 mb-2">Start a Conversation</h4>
              <p className="text-sm text-slate-600 mb-4">
                Ask me about your {audience} strategy for adopting {productName} at {companyName}.
              </p>
              <div className="text-xs text-slate-500 space-y-1">
                <p>💡 "How can we improve user adoption?"</p>
                <p>📊 "What metrics should we track?"</p>
                <p>🎯 "Can you suggest training priorities?"</p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {messages.map((msg, index) => (
                <div
                  key={msg.id || index}
                  className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.role !== 'user' && (
                    <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      {getMessageIcon(msg.role)}
                    </div>
                  )}
                  <div className={`max-w-[75%] ${msg.role === 'user' ? 'order-first' : ''}`}>
                    <div
                      className={`rounded-lg p-3 ${
                        msg.role === 'user'
                          ? 'bg-blue-600 text-white'
                          : msg.role === 'assistant'
                          ? 'bg-slate-100 text-slate-900'
                          : 'bg-yellow-50 text-yellow-800 border border-yellow-200'
                      }`}
                    >
                      <p className="text-sm whitespace-pre-wrap" data-testid={`message-${msg.role}-${index}`}>
                        {msg.content}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 mt-1 px-1">
                      <span className="text-xs text-slate-500">
                        {formatTime(msg.createdAt)}
                      </span>
                      {msg.role === 'assistant' && (
                        <Badge variant="outline" className="text-xs py-0 px-2">
                          AI
                        </Badge>
                      )}
                    </div>
                  </div>
                  {msg.role === 'user' && (
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      {getMessageIcon(msg.role)}
                    </div>
                  )}
                </div>
              ))}
              {sendMessageMutation.isPending && (
                <div className="flex gap-3 justify-start">
                  <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <i className="fas fa-robot text-orange-600"></i>
                  </div>
                  <div className="bg-slate-100 rounded-lg p-3">
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                      AI is thinking...
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          )}
        </ScrollArea>
      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-slate-200 bg-slate-50 rounded-b-lg">
        <div className="flex gap-2">
          <Input
            ref={inputRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask about your strategy..."
            disabled={sendMessageMutation.isPending}
            className="flex-1"
            data-testid="input-chat-message"
          />
          <Button
            onClick={handleSendMessage}
            disabled={!message.trim() || sendMessageMutation.isPending}
            className="bg-orange-600 hover:bg-orange-700 text-white px-3"
            data-testid="button-send-message"
          >
            {sendMessageMutation.isPending ? (
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
            ) : (
              <i className="fas fa-paper-plane"></i>
            )}
          </Button>
        </div>
        <p className="text-xs text-slate-500 mt-2 text-center">
          AI assistant can help refine your {audience} adoption strategy
        </p>
      </div>
    </div>
  );
}