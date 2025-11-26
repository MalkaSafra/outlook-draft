import React, { useState } from 'react';
import {
  TextField,
  Button,
  Typography,
  Box,
  Paper,
  Stack,
} from '@mui/material';

const MailForm: React.FC = () => {
  const [to, setTo] = useState('');
  const [cc, setCc] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [file, setFile] = useState<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.length) {
      setFile(e.target.files[0]);
    }
  };

  const handleDraftClick = () => {
    const mailto = `mailto:${to}?cc=${cc}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  };

  return (
    <Paper elevation={3} sx={{ p: 4, maxWidth: 600, mx: 'auto', mt: 8 }}>
      <Typography variant="h5" gutterBottom textAlign="center">
        טופס פתיחת טיוטת מייל
      </Typography>
      <Stack spacing={2}>
        <TextField
          label="נמען"
          value={to}
          onChange={(e) => setTo(e.target.value)}
          fullWidth
        />
        <TextField
          label="עותק (CC)"
          value={cc}
          onChange={(e) => setCc(e.target.value)}
          fullWidth
        />
        <TextField
          label="נושא"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          fullWidth
        />
        <TextField
          label="תוכן ההודעה"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          multiline
          rows={5}
          fullWidth
        />
        <Button variant="outlined" component="label">
          בחר קובץ
          <input type="file" hidden onChange={handleFileChange} />
        </Button>
        {file && (
          <Typography variant="body2" color="text.secondary">
            נבחר קובץ: {file.name}
          </Typography>
        )}
        <Box textAlign="center">
          <Button variant="contained" color="primary" onClick={handleDraftClick}>
            פתח טיוטה
          </Button>
        </Box>
      </Stack>
    </Paper>
  );
};

export default MailForm;
