// src/components/ChatInputForm.tsx
import * as React from 'react';
import { TextField, Button, Box } from '@mui/material';
import {type  Message } from './../types'

interface ChatInputFormProps {
  onSendMessage: (message: Message) => void;
}

const initialState: Message = {
  username: null, 
  message: null, 
}

export const ChatInputForm: React.FC<ChatInputFormProps> = ({ onSendMessage }) => {
  const [currentMessage, setMessage] = React.useState(initialState);
  const [curUsername, setUsername] = React.useState('');
  const [currentMessageString, setMessageString] = React.useState('');

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    console.log("i'm here")
    console.log(curUsername);
    console.log(currentMessageString)
    if (curUsername && currentMessageString)  { 
      onSendMessage({username:curUsername, message: currentMessageString});
      setMessage(initialState); 
    }
  };

  return (
    <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          width: 800,
          height: 800, 

        }}
         style={{ 
            background: "rgb(255, 255, 255)", 
            color: "rgb(0,0,0)"
         }}
      >
      <TextField
        variant="outlined"
        placeholder="Username"
        value={curUsername}
        onChange={(e) => setUsername(e.target.value)}
        size="small"
        sx={{
          width: "30%", 
          '& .MuiOutlinedInput-root': {
            borderRadius: '12px',
            bgcolor: '#fff',
          }
        }}     
    />
      <TextField
        
        variant="outlined"
        placeholder="Type a message..."
        value={currentMessageString}
        onChange={(e) => setMessageString(e.target.value)}
        size="small"
        sx={{
          width: "70%", 
          '& .MuiOutlinedInput-root': {
            borderRadius: '12px',
            bgcolor: '#fff',
          }
        }}     
    />
      <Button
          type="submit"
          variant="contained"
          sx={{
            borderRadius: '12px',
            textTransform: 'none',
            bgcolor: '#3f51b5',
            '&:hover': { bgcolor: '#303f9f' },
          }}
        >
        Send
      </Button>
    </Box>
  );
};