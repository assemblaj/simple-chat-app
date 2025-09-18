import { useReducer, useState, useEffect } from 'react'
import './App.css'
import { ChatDisplay } from './components/ChatDisplay'
import { ChatInputForm } from './components/ChatInputForm'
import {displayReducer, diaplayInitialState, textFormReducer, textFormInitalState } from './reducer';
import {postMessage, getMessages} from './api';
import {type Message} from './types'
import {  Box } from '@mui/material';

function App() {
  const pollingInterval = 3000
  const [currentDisplayState, displayDispatch] = useReducer(displayReducer, diaplayInitialState); 
  const [currentTextFormState, textFormDispatc] = useReducer(textFormReducer, textFormInitalState); 

  const handlePostMessageClick = (message:Message) => {

    if (message !== null) {
        postMessage(message , textFormDispatc, displayDispatch); 
    }
  }; 

  useEffect(() => {
    getMessages(displayDispatch)
  }, []);


  useEffect(() => {
    const intervalId = setInterval(() => {
      getMessages(displayDispatch);
    }, 3000);
    return () => clearInterval(intervalId);
  }, [pollingInterval]);
  
  return (
    <>
      <Box sx={{ display: 'flex', justifyContent: 'center', px: 2 }}>
         <ChatDisplay curMessages={ currentDisplayState.messages}/>
      </Box>
      <ChatInputForm onSendMessage={handlePostMessageClick}/> 
    </>
  )
}

export default App
