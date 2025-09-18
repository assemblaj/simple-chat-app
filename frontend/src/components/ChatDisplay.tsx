import {Fragment, useRef, useEffect, useState,  type FC} from 'react';
import  {
  List, 
  ListItem, 
  ListItemText, 
} from '@mui/material'; // <--- HERE 
import { type Message } from '../types'

interface ChatDisplayProps {
  curMessages: Message[];
}

export const  ChatDisplay: FC<ChatDisplayProps> = ({ curMessages }) => {
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [curMessages]);

  return (
    <List
      sx={{
        width: '100%',
        maxWidth: '640px',
        minHeight: '400px',  // 👈 Add this
        bgcolor: '#f9f9f9',
        border: '1px solid #ddd',
        borderRadius: '8px',
        p: 2,
        overflowY: 'auto',
        maxHeight: '400px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      }}
    >
      { curMessages.map((message, index) => (
        <ListItem
          key={`message-${index}`}
          sx={{
            mb: 1,
            p: 1.5,
            bgcolor: '#ffffff',
            borderRadius: '12px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
            wordBreak: 'break-word',
          }}
        >
          <ListItemText
              primary={
                <Fragment>
                  <span style={{ fontWeight: 'bold' }}>{message.username}:</span> {message.message}
                </Fragment>
              }
              sx={{
                color: '#333',
                overflowWrap: 'break-word',
                wordBreak: 'break-word',
                whiteSpace: 'pre-wrap', // support line breaks
              }}          />
        </ListItem>
      ))}
    <div ref={bottomRef} />
    </List>
  );};

  