import { useState, useRef, useEffect } from "react";
import {
  MessageSquare, Send, Search, MoreVertical, Phone, Video,
  Paperclip, Smile, Image as ImageIcon, Check, CheckCheck,
  Circle, Home, Calendar, Settings, Archive, Star, Info
} from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Separator } from "./ui/separator";
import { ScrollArea } from "./ui/scroll-area";
import { motion, AnimatePresence } from "motion/react";
import { useLanguage } from "../context/LanguageContext";

interface MessagesProps {
  onBack?: () => void;
}

interface Message {
  id: number;
  senderId: number;
  text: string;
  timestamp: string;
  read: boolean;
  type?: "text" | "image" | "booking";
  attachmentUrl?: string;
  bookingInfo?: {
    propertyName: string;
    dates: string;
    bookingId: string;
  };
}

interface Conversation {
  id: number;
  contactName: string;
  contactAvatar: string;
  contactType: "host" | "guest" | "support";
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  online: boolean;
  propertyRelated?: string;
  messages: Message[];
}

export function Messages({ onBack }: MessagesProps) {
  const [conversations, setConversations] = useState<Conversation[]>([
    {
      id: 1,
      contactName: "Sarah Johnson",
      contactAvatar: "https://images.unsplash.com/photo-1531299983330-093763e1d963?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwZXJzb24lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjQ4MzQ1NjV8MA&ixlib=rb-4.1.0&q=80&w=1080",
      contactType: "host",
      lastMessage: "Looking forward to hosting you! Let me know if you need anything.",
      lastMessageTime: "2024-12-04T11:30:00",
      unreadCount: 2,
      online: true,
      propertyRelated: "Modern Downtown Apartment",
      messages: [
        {
          id: 1,
          senderId: 2,
          text: "Hi! I have a booking at your property next week. Just wanted to confirm the check-in time.",
          timestamp: "2024-12-04T10:15:00",
          read: true
        },
        {
          id: 2,
          senderId: 1,
          text: "Hello! Yes, check-in is from 3 PM to 8 PM. I'll send you the door code a day before your arrival.",
          timestamp: "2024-12-04T10:20:00",
          read: true
        },
        {
          id: 3,
          senderId: 2,
          text: "Perfect! Is parking included?",
          timestamp: "2024-12-04T10:22:00",
          read: true
        },
        {
          id: 4,
          senderId: 1,
          text: "Yes, you have one dedicated parking spot in the underground garage. I'll include the access details with the door code.",
          timestamp: "2024-12-04T10:25:00",
          read: true
        },
        {
          id: 5,
          senderId: 1,
          text: "Looking forward to hosting you! Let me know if you need anything.",
          timestamp: "2024-12-04T11:30:00",
          read: false
        }
      ]
    },
    {
      id: 2,
      contactName: "GoRent Support",
      contactAvatar: "https://images.unsplash.com/photo-1653212883731-4d5bc66e0181?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXN0b21lciUyMHN1cHBvcnQlMjBhZ2VudHxlbnwxfHx8fDE3NjQ4NjA0OTV8MA&ixlib=rb-4.1.0&q=80&w=1080",
      contactType: "support",
      lastMessage: "Your identity verification has been approved! You can now book instantly.",
      lastMessageTime: "2024-12-03T14:45:00",
      unreadCount: 0,
      online: true,
      messages: [
        {
          id: 1,
          senderId: 2,
          text: "Hi, I submitted my ID verification yesterday. Any update on the status?",
          timestamp: "2024-12-03T14:30:00",
          read: true
        },
        {
          id: 2,
          senderId: 1,
          text: "Hello! Let me check that for you right away.",
          timestamp: "2024-12-03T14:32:00",
          read: true
        },
        {
          id: 3,
          senderId: 1,
          text: "Great news! Your verification has been processed and approved. You now have instant booking access for all properties.",
          timestamp: "2024-12-03T14:35:00",
          read: true
        },
        {
          id: 4,
          senderId: 2,
          text: "That's wonderful, thank you!",
          timestamp: "2024-12-03T14:40:00",
          read: true
        },
        {
          id: 5,
          senderId: 1,
          text: "Your identity verification has been approved! You can now book instantly.",
          timestamp: "2024-12-03T14:45:00",
          read: true
        }
      ]
    },
    {
      id: 3,
      contactName: "Michael Chen",
      contactAvatar: "https://images.unsplash.com/photo-1689600944138-da3b150d9cb8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHByb2Zlc3Npb25hbCUyMGhlYWRzaG90fGVufDF8fHx8MTc2NDgxMjUyMnww&ixlib=rb-4.1.0&q=80&w=1080",
      contactType: "host",
      lastMessage: "The pool is heated and ready for your stay!",
      lastMessageTime: "2024-12-02T16:20:00",
      unreadCount: 0,
      online: false,
      propertyRelated: "Luxury Beachfront Villa",
      messages: [
        {
          id: 1,
          senderId: 2,
          text: "Hi Michael, I'm really excited about our upcoming stay at your villa!",
          timestamp: "2024-12-02T15:00:00",
          read: true
        },
        {
          id: 2,
          senderId: 1,
          text: "Thank you! We're excited to host you. The property will be spotless and ready.",
          timestamp: "2024-12-02T15:30:00",
          read: true
        },
        {
          id: 3,
          senderId: 2,
          text: "Is the pool heated? We're coming with kids.",
          timestamp: "2024-12-02T16:00:00",
          read: true
        },
        {
          id: 4,
          senderId: 1,
          text: "The pool is heated and ready for your stay!",
          timestamp: "2024-12-02T16:20:00",
          read: true
        }
      ]
    },
    {
      id: 4,
      contactName: "Emma Rodriguez",
      contactAvatar: "https://images.unsplash.com/photo-1623594675959-02360202d4d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHByb2Zlc3Npb25hbCUyMHBvcnRyYWl0fGVufDF8fHx8MTc2NDc3NDU3NXww&ixlib=rb-4.1.0&q=80&w=1080",
      contactType: "host",
      lastMessage: "I'll get back to you soon about the availability.",
      lastMessageTime: "2024-12-01T10:15:00",
      unreadCount: 0,
      online: false,
      propertyRelated: "Cozy Studio in Arts District",
      messages: [
        {
          id: 1,
          senderId: 2,
          text: "Hi Emma, is your studio available for an extended stay in February?",
          timestamp: "2024-12-01T09:00:00",
          read: true
        },
        {
          id: 2,
          senderId: 1,
          text: "Hi! Let me check my calendar and see if I can accommodate a longer booking.",
          timestamp: "2024-12-01T10:00:00",
          read: true
        },
        {
          id: 3,
          senderId: 1,
          text: "I'll get back to you soon about the availability.",
          timestamp: "2024-12-01T10:15:00",
          read: true
        }
      ]
    }
  ]);

  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(conversations[0]);
  const [searchQuery, setSearchQuery] = useState("");
  const [newMessage, setNewMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const currentUserId = 2; // Current logged-in user ID

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [selectedConversation?.messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedConversation) return;

    const newMsg: Message = {
      id: selectedConversation.messages.length + 1,
      senderId: currentUserId,
      text: newMessage,
      timestamp: new Date().toISOString(),
      read: false
    };

    // Update conversation with new message
    setConversations(conversations.map(conv => {
      if (conv.id === selectedConversation.id) {
        return {
          ...conv,
          messages: [...conv.messages, newMsg],
          lastMessage: newMessage,
          lastMessageTime: new Date().toISOString()
        };
      }
      return conv;
    }));

    // Update selected conversation
    setSelectedConversation({
      ...selectedConversation,
      messages: [...selectedConversation.messages, newMsg],
      lastMessage: newMessage,
      lastMessageTime: new Date().toISOString()
    });

    setNewMessage("");

    // Simulate typing indicator and response for support/hosts
    if (selectedConversation.contactType === "support") {
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        const responseMsg: Message = {
          id: selectedConversation.messages.length + 2,
          senderId: 1,
          text: "Thanks for your message! Our team will review this and get back to you shortly.",
          timestamp: new Date().toISOString(),
          read: false
        };
        
        setConversations(conversations.map(conv => {
          if (conv.id === selectedConversation.id) {
            return {
              ...conv,
              messages: [...conv.messages, newMsg, responseMsg],
              lastMessage: responseMsg.text,
              lastMessageTime: responseMsg.timestamp
            };
          }
          return conv;
        }));

        setSelectedConversation({
          ...selectedConversation,
          messages: [...selectedConversation.messages, newMsg, responseMsg]
        });
      }, 2000);
    }
  };

  const formatMessageTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));

    if (diffInHours < 1) {
      return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    } else if (diffInHours < 24) {
      return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    } else if (diffInHours < 48) {
      return "Yesterday";
    } else {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
  };

  const getFilteredConversations = () => {
    if (!searchQuery) return conversations;
    
    return conversations.filter(conv =>
      conv.contactName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      conv.lastMessage.toLowerCase().includes(searchQuery.toLowerCase()) ||
      conv.propertyRelated?.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  const filteredConversations = getFilteredConversations();
  const totalUnread = conversations.reduce((sum, conv) => sum + conv.unreadCount, 0);

  const markAsRead = (conversationId: number) => {
    setConversations(conversations.map(conv => {
      if (conv.id === conversationId) {
        return {
          ...conv,
          unreadCount: 0,
          messages: conv.messages.map(msg => ({ ...msg, read: true }))
        };
      }
      return conv;
    }));
  };

  const getContactTypeBadge = (type: string) => {
    switch (type) {
      case "support":
        return <Badge className="bg-gradient-to-r from-blue-600 to-cyan-500 text-xs">{t('messages.support')}</Badge>;
      case "host":
        return <Badge variant="secondary" className="text-xs">{t('messages.host')}</Badge>;
      case "guest":
        return <Badge variant="secondary" className="text-xs">{t('messages.guest')}</Badge>;
      default:
        return null;
    }
  };

  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-4 md:px-6 py-8">
        {/* Back Button */}
        {onBack && (
          <Button variant="ghost" onClick={onBack} className="mb-6">
            ← {t('messages.backToHome')}
          </Button>
        )}

        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-slate-900 mb-2 flex items-center gap-3">
                {t('messages.title')}
                {totalUnread > 0 && (
                  <Badge className="bg-gradient-to-r from-blue-600 to-cyan-500">
                    {totalUnread} {t('messages.unread')}
                  </Badge>
                )}
              </h1>
              <p className="text-slate-600">
                {t('messages.subtitle')}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Messages Interface */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card className="overflow-hidden">
            <div className="grid md:grid-cols-[380px_1fr] h-[calc(100vh-280px)] min-h-[600px]">
              {/* Conversations List */}
              <div className="border-r bg-slate-50/50">
                {/* Search */}
                <div className="p-4 border-b bg-white">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input
                      type="text"
                      placeholder={t('messages.searchConversations')}
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                {/* Conversation List */}
                <ScrollArea className="h-[calc(100%-73px)]">
                  <div className="p-2">
                    {filteredConversations.length > 0 ? (
                      <AnimatePresence>
                        {filteredConversations.map((conversation) => (
                          <motion.div
                            key={conversation.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.2 }}
                          >
                            <button
                              onClick={() => {
                                setSelectedConversation(conversation);
                                markAsRead(conversation.id);
                              }}
                              className={`w-full p-4 rounded-lg text-left transition-colors mb-2 ${
                                selectedConversation?.id === conversation.id
                                  ? "bg-white shadow-sm"
                                  : "hover:bg-white/50"
                              }`}
                            >
                              <div className="flex gap-3">
                                <div className="relative flex-shrink-0">
                                  <Avatar className="h-12 w-12">
                                    <AvatarImage src={conversation.contactAvatar} />
                                    <AvatarFallback>
                                      {conversation.contactName.split(' ').map(n => n[0]).join('')}
                                    </AvatarFallback>
                                  </Avatar>
                                  {conversation.online && (
                                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
                                  )}
                                </div>

                                <div className="flex-1 min-w-0">
                                  <div className="flex items-start justify-between mb-1">
                                    <h4 className={`truncate ${
                                      conversation.unreadCount > 0 ? "text-slate-900" : "text-slate-700"
                                    }`}>
                                      {conversation.contactName}
                                    </h4>
                                    <span className="text-xs text-slate-500 flex-shrink-0 ml-2">
                                      {formatMessageTime(conversation.lastMessageTime)}
                                    </span>
                                  </div>
                                  
                                  <div className="flex items-center gap-2 mb-1">
                                    {getContactTypeBadge(conversation.contactType)}
                                  </div>

                                  {conversation.propertyRelated && (
                                    <div className="flex items-center gap-1 text-xs text-slate-500 mb-1">
                                      <Home className="h-3 w-3" />
                                      <span className="truncate">{conversation.propertyRelated}</span>
                                    </div>
                                  )}

                                  <div className="flex items-center justify-between">
                                    <p className={`text-sm truncate ${
                                      conversation.unreadCount > 0 
                                        ? "text-slate-900" 
                                        : "text-slate-500"
                                    }`}>
                                      {conversation.lastMessage}
                                    </p>
                                    {conversation.unreadCount > 0 && (
                                      <span className="flex-shrink-0 ml-2 px-2 py-0.5 bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-xs rounded-full">
                                        {conversation.unreadCount}
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </button>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    ) : (
                      <div className="text-center py-12">
                        <MessageSquare className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                        <p className="text-slate-600">No conversations found</p>
                      </div>
                    )}
                  </div>
                </ScrollArea>
              </div>

              {/* Chat Area */}
              {selectedConversation ? (
                <div className="flex flex-col bg-white">
                  {/* Chat Header */}
                  <div className="p-4 border-b flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={selectedConversation.contactAvatar} />
                          <AvatarFallback>
                            {selectedConversation.contactName.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        {selectedConversation.online && (
                          <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full"></span>
                        )}
                      </div>
                      <div>
                        <h3 className="text-slate-900 flex items-center gap-2">
                          {selectedConversation.contactName}
                          {getContactTypeBadge(selectedConversation.contactType)}
                        </h3>
                        <p className="text-sm text-slate-500">
                          {selectedConversation.online ? "Online" : "Offline"}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="icon">
                        <Phone className="h-5 w-5" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Video className="h-5 w-5" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Info className="h-5 w-5" />
                      </Button>
                    </div>
                  </div>

                  {/* Property Context Banner */}
                  {selectedConversation.propertyRelated && (
                    <div className="px-4 py-3 bg-blue-50 border-b">
                      <div className="flex items-center gap-2 text-sm">
                        <Home className="h-4 w-4 text-blue-600" />
                        <span className="text-slate-700">
                          Conversation about:{" "}
                          <strong className="text-slate-900">{selectedConversation.propertyRelated}</strong>
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Messages */}
                  <ScrollArea className="flex-1 p-4">
                    <div className="space-y-4">
                      <AnimatePresence>
                        {selectedConversation.messages.map((message, index) => {
                          const isMine = message.senderId === currentUserId;
                          const showAvatar = index === 0 || 
                            selectedConversation.messages[index - 1].senderId !== message.senderId;

                          return (
                            <motion.div
                              key={message.id}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.2 }}
                              className={`flex gap-3 ${isMine ? "flex-row-reverse" : ""}`}
                            >
                              <div className="flex-shrink-0">
                                {showAvatar ? (
                                  <Avatar className="h-8 w-8">
                                    <AvatarImage 
                                      src={isMine ? "https://api.dicebear.com/7.x/avataaars/svg?seed=user" : selectedConversation.contactAvatar} 
                                    />
                                    <AvatarFallback>
                                      {isMine ? "You" : selectedConversation.contactName.split(' ').map(n => n[0]).join('')}
                                    </AvatarFallback>
                                  </Avatar>
                                ) : (
                                  <div className="w-8"></div>
                                )}
                              </div>

                              <div className={`flex flex-col gap-1 max-w-[70%] ${isMine ? "items-end" : "items-start"}`}>
                                <div
                                  className={`rounded-2xl px-4 py-2 ${
                                    isMine
                                      ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white"
                                      : "bg-slate-100 text-slate-900"
                                  }`}
                                >
                                  <p className="text-sm leading-relaxed">{message.text}</p>
                                </div>
                                <div className="flex items-center gap-1 px-2">
                                  <span className="text-xs text-slate-500">
                                    {formatMessageTime(message.timestamp)}
                                  </span>
                                  {isMine && (
                                    message.read ? (
                                      <CheckCheck className="h-3 w-3 text-blue-600" />
                                    ) : (
                                      <Check className="h-3 w-3 text-slate-400" />
                                    )
                                  )}
                                </div>
                              </div>
                            </motion.div>
                          );
                        })}
                      </AnimatePresence>

                      {/* Typing Indicator */}
                      {isTyping && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="flex gap-3"
                        >
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={selectedConversation.contactAvatar} />
                            <AvatarFallback>
                              {selectedConversation.contactName.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div className="bg-slate-100 rounded-2xl px-4 py-3">
                            <div className="flex gap-1">
                              <Circle className="h-2 w-2 fill-slate-400 text-slate-400 animate-bounce" style={{ animationDelay: "0ms" }} />
                              <Circle className="h-2 w-2 fill-slate-400 text-slate-400 animate-bounce" style={{ animationDelay: "150ms" }} />
                              <Circle className="h-2 w-2 fill-slate-400 text-slate-400 animate-bounce" style={{ animationDelay: "300ms" }} />
                            </div>
                          </div>
                        </motion.div>
                      )}

                      <div ref={messagesEndRef} />
                    </div>
                  </ScrollArea>

                  {/* Message Input */}
                  <div className="p-4 border-t">
                    <form onSubmit={handleSendMessage} className="flex items-end gap-2">
                      <div className="flex gap-2">
                        <Button type="button" variant="ghost" size="icon" className="flex-shrink-0">
                          <Paperclip className="h-5 w-5" />
                        </Button>
                        <Button type="button" variant="ghost" size="icon" className="flex-shrink-0">
                          <ImageIcon className="h-5 w-5" />
                        </Button>
                      </div>
                      
                      <div className="flex-1 relative">
                        <Input
                          type="text"
                          placeholder="Type your message..."
                          value={newMessage}
                          onChange={(e) => setNewMessage(e.target.value)}
                          className="pr-12"
                        />
                        <Button 
                          type="button" 
                          variant="ghost" 
                          size="icon"
                          className="absolute right-1 top-1/2 -translate-y-1/2"
                        >
                          <Smile className="h-5 w-5" />
                        </Button>
                      </div>

                      <Button 
                        type="submit" 
                        size="icon"
                        className="bg-gradient-to-r from-blue-600 to-cyan-500 flex-shrink-0"
                        disabled={!newMessage.trim()}
                      >
                        <Send className="h-5 w-5" />
                      </Button>
                    </form>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-center bg-white">
                  <div className="text-center">
                    <MessageSquare className="h-16 w-16 text-slate-400 mx-auto mb-4" />
                    <h3 className="text-slate-900 mb-2">Select a conversation</h3>
                    <p className="text-slate-600">
                      Choose a conversation from the list to start messaging
                    </p>
                  </div>
                </div>
              )}
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}