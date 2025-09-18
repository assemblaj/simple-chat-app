import type { DisplayState, DisplayAction, InputFormState, InputFormAction } from './types';

export const diaplayInitialState: DisplayState = {
    messages: [], 
    loading: false,
    error: null,
};

export function displayReducer(state: DisplayState, action: DisplayAction): DisplayState {
    switch (action.type) {
        case 'GET_MESSAGES_REQUEST':  {
            return {
                ...state, 
                loading: true, 
                error: null
            };
        }
        case 'GET_MESSAGES_SUCCESS':  {
            return {
                ...state, 
                loading: false, 
                error: null,
                messages: action.payload.messages
            };
        }
        case 'GET_MESSAGES_FAILUTE':  {
            return {
                ...state, 
                loading: false, 
                error: action.payload.error,
            };
        }

        default: 
            throw new Error(`Unhandled action type: ${(action as any).type}`);
    }
}

export const textFormInitalState: InputFormState = {
    message: null, 
    loading: false,
    error: null,
};

export function textFormReducer(state: InputFormState, action: InputFormAction): InputFormState {
    switch (action.type) {
        case 'POST_MESSAGE_REQUEST':  {
            return {
                ...state, 
                loading: true, 
                error: null
            };
        }
        case 'POST_MESSAGE_SUCCESS':  {
            return {
                ...state, 
                loading: false, 
                error: null,
                message: action.payload.sent
            };
        }
        case 'POST_MESSAGE_FAILUTE':  {
            return {
                ...state, 
                loading: false, 
                error: action.payload.error,
            };
        }

        default: 
            throw new Error(`Unhandled action type: ${(action as any).type}`);
    }
}