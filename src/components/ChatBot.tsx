import React, { useState } from 'react';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! I\'m your AI Health Assistant. I can provide general health advice for common conditions. How can I help you today?',
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState('');

  const healthAdvice = {
    diabetes: 'For diabetes management: Monitor blood sugar regularly, maintain a balanced diet low in refined sugars, exercise regularly, take prescribed medications, and have regular check-ups with your healthcare provider.',
    hypertension: 'For high blood pressure: Reduce sodium intake, maintain a healthy weight, exercise regularly, limit alcohol consumption, quit smoking, and take prescribed medications as directed.',
    heart: 'For heart health: Eat a diet rich in fruits and vegetables, exercise regularly, avoid smoking, limit alcohol, manage stress, and maintain a healthy weight.',
    cold: 'For cold symptoms: Get plenty of rest, stay hydrated, use a humidifier, try warm salt water gargles, and consider over-the-counter medications for symptom relief.',
    fever: 'For fever: Stay hydrated, rest, use fever-reducing medications if appropriate, and seek medical attention if fever persists or is very high.',
    headache: 'For headaches: Stay hydrated, get adequate sleep, manage stress, apply cold or warm compresses, and consider over-the-counter pain relievers if appropriate.',
    default: 'I recommend consulting with a healthcare professional for personalized medical advice. For general wellness: maintain a balanced diet, exercise regularly, get adequate sleep, and have regular health check-ups.',
  };

  const generateBotResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();
    
    if (message.includes('diabetes') || message.includes('blood sugar')) {
      return healthAdvice.diabetes;
    }
    if (message.includes('blood pressure') || message.includes('hypertension')) {
      return healthAdvice.hypertension;
    }
    if (message.includes('heart') || message.includes('cardiac')) {
      return healthAdvice.heart;
    }
    if (message.includes('cold') || message.includes('cough')) {
      return healthAdvice.cold;
    }
    if (message.includes('fever') || message.includes('temperature')) {
      return healthAdvice.fever;
    }
    if (message.includes('headache') || message.includes('migraine')) {
      return healthAdvice.headache;
    }
    
    return healthAdvice.default;
  };

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputMessage,
      sender: 'user',
      timestamp: new Date(),
    };

    const botResponse: Message = {
      id: (Date.now() + 1).toString(),
      text: generateBotResponse(inputMessage),
      sender: 'bot',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage, botResponse]);
    setInputMessage('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Chat Toggle Button */}
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-medical z-50"
          variant="default"
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-80 h-96 bg-background border border-border rounded-lg shadow-medical z-50 flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border bg-primary text-primary-foreground rounded-t-lg">
            <div className="flex items-center gap-2">
              <Bot className="h-5 w-5" />
              <span className="font-semibold">Health Assistant</span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(false)}
              className="text-primary-foreground hover:bg-primary-hover h-8 w-8 p-0"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Messages */}
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-2 ${
                    message.sender === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  {message.sender === 'bot' && (
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-1">
                      <Bot className="h-4 w-4 text-primary-foreground" />
                    </div>
                  )}
                  <div
                    className={`max-w-[70%] p-3 rounded-lg text-sm ${
                      message.sender === 'user'
                        ? 'bg-primary text-primary-foreground ml-auto'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {message.text}
                  </div>
                  {message.sender === 'user' && (
                    <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0 mt-1">
                      <User className="h-4 w-4 text-secondary-foreground" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </ScrollArea>

          {/* Input */}
          <div className="p-4 border-t border-border">
            <div className="flex gap-2">
              <Input
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask about your health..."
                className="flex-1"
              />
              <Button
                onClick={handleSendMessage}
                size="sm"
                className="px-3"
                disabled={!inputMessage.trim()}
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              * This is for general advice only. Consult a doctor for medical issues.
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatBot;