export type AppView = "overview" | "inbox" | "search" | "media" | "bookmarks" | "insights" | "settings";
export type DatabaseMode = "checking" | "connected" | "browser" | "error";
export interface DatabaseStatus { mode: DatabaseMode; message: string; archiveCount?: number; }
export interface ArchiveRecord { id: number; name: string; sourceHash: string; importedAt: number; }
export interface ConversationRecord { id: number; archiveId: number; title: string; lastMessageAt: number | null; }
export interface ParticipantRecord { id: number; conversationId: number; username: string | null; displayName: string | null; isMe: boolean; }
export interface MessageRecord { id: number; conversationId: number; senderId: number | null; sourceMessageId: string | null; timestamp: number | null; originalTimestamp: string | null; messageType: string; body: string; isSystem: boolean; }
