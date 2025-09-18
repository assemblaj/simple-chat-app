export interface Message {
    username: string | null;  
    message: string | null; 
}

export interface DisplayState {
    messages: Message[]; 
    loading: boolean; 
    error: string | null; 
}

export type DisplayAction = 
| { type: 'GET_MESSAGES_REQUEST'; payload: {  } }
| { type: "GET_MESSAGES_SUCCESS";  payload: {messages: Message[] }}
| { type: "GET_MESSAGES_FAILUTE"; payload: { error: string}}

export interface InputFormState {
    message: Message | null; 
    loading: boolean; 
    error: string | null; 
}

export type InputFormAction = 
| { type: 'POST_MESSAGE_REQUEST'; payload: Message }
| { type: "POST_MESSAGE_SUCCESS";  payload: {message: string, sent: Message}}
| { type: "POST_MESSAGE_FAILUTE"; payload: { error: string}}
