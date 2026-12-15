export interface EarlyPayload {
  session_id: string;
  name?: string;
  persona?: string;
  email?: string;
}

export interface EarlyResponse {
  session_id: string;
  name: string | null;
  persona: string | null;
  email: string | null;
}
