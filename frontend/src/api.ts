import axios from 'axios';
import {type Dispatch} from 'react';
import type { DisplayAction, InputFormAction, Message } from './types';

export async function postMessage(message: Message, 
    inputDispatch: Dispatch<InputFormAction>,
    displayDispatch: Dispatch<DisplayAction>
): Promise<void>  {
    inputDispatch( {type: "POST_MESSAGE_REQUEST", payload: message});
    try {
        const response = await axios.post('/api/messages', {username: message.username, message: message.message}, {
            headers: {
            'Content-Type': 'application/json'
            }
        });
        console.log(response.data);
        inputDispatch( { type: 'POST_MESSAGE_SUCCESS', payload: { ...response.data}})
        getMessages(displayDispatch)
    } catch (error: any) {
        console.log(`API call failed`, error);
        let errorMessage = error.message; 
        inputDispatch( { type: 'POST_MESSAGE_FAILUTE', payload: {error: errorMessage}}); 
    }
}   

export async function getMessages(dispatch: Dispatch<DisplayAction>): Promise<void>  {
    dispatch( {type: "GET_MESSAGES_REQUEST", payload: {}});
    try {
        const response = await axios.get('/api/messages', {
            headers: {
            'Content-Type': 'application/json'
            }
        });
        console.log(response.data);
        dispatch( { type: 'GET_MESSAGES_SUCCESS', payload: { ...response.data}})
    } catch (error: any) {
        console.log(`API call failed`, error);
        let errorMessage = error.message; 
        dispatch( { type: 'GET_MESSAGES_FAILUTE', payload: {error: errorMessage}}); 
    }
}   