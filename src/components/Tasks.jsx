import React, { useState } from 'react';
import { Box, Typography, Grid, Card, CardContent, CardActions, Chip, Tabs, Tab, Stack } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import HourglassEmptyIcon from '@mui/icons-material/HourglassEmpty';
import { mockTasks } from '../data/mockTasks';
import { useAuth } from '../contexts/AuthContext';
import PageLayout from './PageLayout';

export default function Tasks() {
  const { user } = useAuth();
  const completed = mockTasks.filter(t => t.completedBy.includes(user.id));
  const incomplete = mockTasks.filter(t => !t.completedBy.includes(user.id));
  const [tab, setTab] = useState(0);

  const tasksToShow = tab === 0 ? incomplete : completed;
  const isComplete = tab === 1;

  return (
    <PageLayout>
      <Box display="flex" flexDirection="row" alignItems="center" justifyContent="center" mb={2} mt={3} width="100%" gap={1.5}>
        <CheckCircleIcon color="success" fontSize="large" />
        <Typography variant="h4" color="green" sx={{ fontFamily: 'Roboto, Helvetica, Arial, sans-serif', fontWeight: 700, fontSize: '2.6rem', textAlign: 'center' }}>
          Eco-friendly Tasks
        </Typography>
      </Box>
      <Tabs value={tab} onChange={(_, v) => setTab(v)} centered sx={{ mb: 2 }}>
        <Tab label="Incomplete" icon={<HourglassEmptyIcon color="primary" />} iconPosition="start" />
        <Tab label="Complete" icon={<CheckCircleIcon color="success" />} iconPosition="start" />
      </Tabs>
      <Grid container spacing={3} justifyContent="center">
        {tasksToShow.length === 0 ? (
          <Grid item xs={12}>
            <Typography align="center" color="text.secondary" mt={4}>
              {isComplete ? 'No completed tasks yet.' : 'All tasks completed!'}
            </Typography>
          </Grid>
        ) : (
          tasksToShow.map(task => (
            <Grid item xs={12} sm={6} md={4} key={task.id} display="flex">
              <Card className="glass-card" sx={{ width: '100%', minHeight: 180, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', animation: 'fadeIn 0.7s' }}>
                <CardContent>
                  <Stack direction="row" alignItems="center" spacing={1} mb={1}>
                    {isComplete ? <CheckCircleIcon color="success" /> : <HourglassEmptyIcon color="primary" />}
                    <Typography variant="h6" fontWeight={600}>{task.title}</Typography>
                  </Stack>
                  <Typography variant="body2" color="text.secondary" mb={2}>{task.description}</Typography>
                </CardContent>
                <CardActions sx={{ justifyContent: 'space-between', px: 2, pb: 2 }}>
                  <Chip label={`+${task.points} pts`} color={isComplete ? 'success' : 'primary'} size="small" />
                  <Chip label={isComplete ? 'Complete' : 'Incomplete'} color={isComplete ? 'success' : 'primary'} icon={isComplete ? <CheckCircleIcon /> : <HourglassEmptyIcon />} variant="outlined" />
                </CardActions>
              </Card>
            </Grid>
          ))
        )}
      </Grid>
    </PageLayout>
  );
} 